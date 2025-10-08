Detect card area tool

This repository includes `detect_card.py` — a simple OpenCV script that detects the largest card-like area in an image, returns coordinates, and optionally saves a cropped (warped) image and a visualization overlay.

Quick usage (PowerShell):

> Install dependencies (recommend creating a virtualenv first)

```powershell
python -m venv .venv; .\.venv\Scripts\Activate.ps1; pip install -r requirements.txt
```

> Run detection and save outputs

```powershell
python .\detect_card.py --input .\public\assets\react.svg --output-crop .\out\card_crop.png --output-vis .\out\card_vis.png --visualize
```

Notes:
- The script prefers to find a 4-point polygon (card) using contour approximation. If none is found it returns a bounding box for the largest contour.
- For photos with noisy backgrounds or weak edges, try adjusting the Canny thresholds or the kernel size in the script.
- If you want to process many images, wrap the call in a simple loop or add a batch mode.
