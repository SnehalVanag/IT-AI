import cv2
import numpy as np
import argparse
import os

def sort_contour_points(pts):
    # pts: 4x2
    rect = np.zeros((4, 2), dtype="float32")
    s = pts.sum(axis=1)
    rect[0] = pts[np.argmin(s)]
    rect[2] = pts[np.argmax(s)]
    diff = np.diff(pts, axis=1)
    rect[1] = pts[np.argmin(diff)]
    rect[3] = pts[np.argmax(diff)]
    return rect


def four_point_transform(image, pts):
    rect = sort_contour_points(pts)
    (tl, tr, br, bl) = rect
    widthA = np.linalg.norm(br - bl)
    widthB = np.linalg.norm(tr - tl)
    maxWidth = int(max(widthA, widthB))
    heightA = np.linalg.norm(tr - br)
    heightB = np.linalg.norm(tl - bl)
    maxHeight = int(max(heightA, heightB))
    dst = np.array([
        [0, 0],
        [maxWidth - 1, 0],
        [maxWidth - 1, maxHeight - 1],
        [0, maxHeight - 1]
    ], dtype="float32")
    M = cv2.getPerspectiveTransform(rect, dst)
    warped = cv2.warpPerspective(image, M, (maxWidth, maxHeight))
    return warped


def detect_card_area(image_path, visualize=False, output_crop=None, output_vis=None):
    image = cv2.imread(image_path)
    if image is None:
        raise FileNotFoundError(f"Could not read image: {image_path}")
    orig = image.copy()
    ratio = image.shape[0] / 500.0
    resized = cv2.resize(image, (int(image.shape[1] / ratio), 500))
    gray = cv2.cvtColor(resized, cv2.COLOR_BGR2GRAY)
    blurred = cv2.GaussianBlur(gray, (5,5), 0)
    edged = cv2.Canny(blurred, 50, 150)

    # Morph close to join edges
    kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (9,9))
    closed = cv2.morphologyEx(edged, cv2.MORPH_CLOSE, kernel)

    contours, _ = cv2.findContours(closed.copy(), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    if not contours:
        return None

    # sort by area descending
    contours = sorted(contours, key=cv2.contourArea, reverse=True)
    card_contour = None
    for cnt in contours:
        peri = cv2.arcLength(cnt, True)
        approx = cv2.approxPolyDP(cnt, 0.02 * peri, True)
        if len(approx) == 4:
            card_contour = approx
            break

    if card_contour is None:
        # fallback: take largest contour's bounding rect
        c = contours[0]
        x,y,w,h = cv2.boundingRect(c)
        # scale back to original size
        x = int(x * ratio); y = int(y * ratio); w = int(w * ratio); h = int(h * ratio)
        bbox = (x, y, w, h)
        if output_crop:
            crop = orig[y:y+h, x:x+w]
            cv2.imwrite(output_crop, crop)
        if visualize and output_vis:
            vis = orig.copy()
            cv2.rectangle(vis, (x,y), (x+w, y+h), (0,255,0), 3)
            cv2.imwrite(output_vis, vis)
        return {'type':'bbox', 'bbox':bbox}

    # If we have a quad, do perspective transform
    pts = card_contour.reshape(4,2) * ratio
    warped = four_point_transform(orig, pts)
    if output_crop:
        cv2.imwrite(output_crop, warped)
    if visualize and output_vis:
        vis = orig.copy()
        pts_int = (pts).astype(int)
        cv2.polylines(vis, [pts_int], True, (0,255,0), 3)
        cv2.imwrite(output_vis, vis)
    return {'type':'warped', 'quad': pts.tolist()}


def main():
    p = argparse.ArgumentParser(description='Detect card-like area in an image')
    p.add_argument('--input', '-i', required=True, help='Input image path')
    p.add_argument('--output-crop', '-o', help='Path to save cropped card (or warped)')
    p.add_argument('--output-vis', '-v', help='Path to save visualization overlay')
    p.add_argument('--visualize', action='store_true', help='Save visualization overlay')
    args = p.parse_args()

    res = detect_card_area(args.input, visualize=args.visualize, output_crop=args.output_crop, output_vis=args.output_vis)
    if res is None:
        print('No card-like area detected')
    else:
        if res['type'] == 'bbox':
            x,y,w,h = res['bbox']
            print(f"bbox: x={x}, y={y}, w={w}, h={h}")
        else:
            print('quad points:')
            for p in res['quad']:
                print(f"  {p}")

if __name__ == '__main__':
    main()
