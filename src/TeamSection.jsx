import React from 'react'
import './TeamSection.css'
import avatarImg from './assets/team_member.jpg'

const members = [
  {
    name: 'Manohar Patil',
    role: 'Chief Executive Officer',
    desc: 'Visionary leader with 12+ years in fintech, focused on building accessible financial products.'
  },
  {
    name: 'Parth Modi',
    role: 'Chief Financial Officer',
    desc: 'Financial strategist with deep expertise in capital management, fundraising, and ensuring long-term fiscal stability.'
  },
  {
    name: 'Manjeet Kumar',
    role: 'Chief Operating Officer',
    desc: 'Operations specialist focused on streamlining processes, scaling teams, and delivering efficient business outcomes.'
  },
  {
    name: 'Aniket Gupta',
    role: 'Chief Technology Officer',
    desc: 'Tech leader experienced in architecting scalable platforms, leading engineering teams, and driving product innovation.'
  }
]

export default function TeamSection() {
  return (
    <section className="team-section">
      <div className="container">
        <h2 className="team-title">Technical Team</h2>

        <div className="team-grid">
          {members.map((m, i) => (
            <div className="team-card" key={i}>
              <div className="card-top" aria-hidden="true"></div>
              <div className="card-inner">
                <div className="">
                  <img src={avatarImg} alt="avatar" className="avatar" />
                </div>
                <h3 className="member-name">{m.name}</h3>
                <div className="member-role">{m.role}</div>
                <p className="member-desc">{m.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="team-cta-wrap">
          <button className="team-cta">Meet Our Team <span className="arrow">→</span></button>
        </div>
      </div>
    </section>
  )
}
