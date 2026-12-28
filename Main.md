---
layout: section-index
title: "About"
permalink: /resume/
description: "Education, experience, and skills."
body_class: resume-page
---

<style>
  .resume-page .section-index > hr {
    border-top-color: var(--portfolio-rule);
  }

  .resume-profile {
    display: grid;
    grid-template-columns: clamp(9rem, 16vw, 10.5rem) minmax(0, 1fr);
    align-items: center;
    gap: clamp(1.5rem, 4vw, 3rem);
    padding-bottom: 2rem;
    margin-bottom: 2rem;
    border-bottom: 1px solid var(--portfolio-rule);
    color: #000;
  }

  .resume-profile h1,
  .resume-profile a {
    color: inherit;
  }

  .resume-portrait {
    overflow: hidden;
    border-radius: 1rem;
  }

  .resume-portrait span {
    display: grid;
    place-items: center;
    aspect-ratio: 1;
    background: var(--portfolio-tint);
    font-size: 3rem;
    font-weight: 700;
  }

  .resume-portrait img {
    width: 100%;
    height: auto;
    margin: 0;
    object-fit: contain;
  }

  .resume-profile h1 {
    margin: 0 0 0.5rem;
    font-size: clamp(1.5rem, 3.5vw - 5pt, 1.9375rem);
    font-weight: 700;
    letter-spacing: -0.025em;
  }

  .resume-profile p {
    margin: 0;
    font-weight: 500;
  }

  .resume-profile address {
    display: grid;
    gap: 0.25rem;
    margin-top: 0.875rem;
    font-size: 0.9375rem;
    font-style: normal;
  }

  .resume-profile address > * {
    display: flex;
    align-items: baseline;
    gap: 0.5rem;
    width: fit-content;
    max-width: 100%;
  }

  .resume-profile svg {
    flex: none;
    width: 1em;
    height: 1em;
    transform: translateY(0.15em);
    fill: none;
    stroke: currentColor;
    stroke-width: 1.8;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .resume-grid {
    display: grid;
    grid-template-columns: minmax(9rem, 22%) minmax(0, 1fr);
    gap: 0.9rem 1.5rem;
    margin: 0 0 1.75rem;
  }

  .resume-grid dd {
    margin: 0;
  }

  .resume-grid dt {
    color: var(--muted-color);
  }

  .section-index > h3:not(:first-of-type) {
    margin-block-start: 3.25rem;
  }

  @media (max-width: 600px) {
    .resume-profile {
      grid-template-columns: minmax(0, 1fr);
      gap: 1.25rem;
    }

    .resume-portrait {
      width: 9rem;
    }

    .resume-grid {
      grid-template-columns: 1fr;
      row-gap: 0.3rem;
    }

    .resume-grid dd:not(:last-child) {
      margin-bottom: 0.6rem;
    }
  }
</style>

<header class="resume-profile">
  <div class="resume-portrait">
    {% assign portrait = site.static_files | where: "path", "/assets/resume/profile.jpg" | first %}
    {% if portrait %}
      <img src="{{ portrait.path | relative_url }}" alt="Seoyoung Yoon" width="2324" height="2988">
    {% else %}
      <span aria-hidden="true">SY</span>
    {% endif %}
  </div>
  <div>
    <h1>Seoyoung Yoon</h1>
    <p>Undergraduate<br>Dongguk University</p>
    <address>
      <span>
        <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
        109 Yangjae-daero 2-gil, Seocho-gu, Seoul, Republic of Korea
      </span>
      <a href="mailto:zxwmqxx@gmail.com">
        <svg aria-hidden="true" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/></svg>
        zxwmqxx@gmail.com
      </a>
      <a href="https://www.linkedin.com/in/seoyoung-yoon-a210a2419/" target="_blank" rel="noopener noreferrer">
        <svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 11v6M8 7.5v.1M12 11v6m0-3.5a2.5 2.5 0 0 1 5 0V17"/></svg>
        linkedin.com/in/seoyoung-yoon-a210a2419
      </a>
      <a href="tel:+821057253565">
        <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 3h4l2 5-3 2a16 16 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A18 18 0 0 1 3 5a2 2 0 0 1 2-2Z"/></svg>
        +82) 010-5725-3565
      </a>
    </address>
  </div>
</header>

## Education

<dl class="resume-grid resume-timeline">
  <div class="resume-row">
    <dt>2024.02 – 2028.02</dt>
    <dd>
      <strong>Dongguk University</strong><br>
      Department of Computer Engineering (Advanced)<br>
    </dd>
  </div>

  <div class="resume-row">
    <dt>2020.03 – 2023.02</dt>
    <dd><strong>Sookmyung Girls' High School</strong></dd>
  </div>
</dl>

---

## Experience

<dl class="resume-grid resume-timeline">
  <div class="resume-row">
    <dt>2026.02 – Present</dt>
    <dd>Undergraduate Research Intern at <em><a href="https://noslab.github.io/">NOSLab</a> (Prof. Donghyun Kang)</em></dd>
  </div>

  <div class="resume-row">
    <dt>2022.12 – Present</dt>
    <dd>
      <button type="button" id="part-time-experience-trigger" class="resume-experience-trigger" aria-controls="part-time-experience" aria-haspopup="dialog">
        Various part-time jobs
      </button>
    </dd>
  </div>
</dl>

<link rel="stylesheet" href="{{ '/assets/css/resume-experience.css' | relative_url }}">

<dialog id="part-time-experience" class="resume-experience-dialog" aria-label="Various part-time jobs">
  <div class="resume-experience-panel">
    <form method="dialog">
      <button type="submit" class="resume-experience-close" aria-label="Close" autofocus>×</button>
    </form>
    <div id="part-time-experience-content">
      <div class="resume-experience-heading">
        <h2 class="resume-experience-title">Various Part-Time Jobs</h2>
        <div class="resume-experience-duration-summary" aria-label="Part-time work duration summary">
          <span>Total: 4 years 8 months 4 days</span>
          <span>(Without overlaps: 3 years 2 months 4 days)</span>
        </div>
      </div>
      <ul class="resume-work-list" role="list">
        <li class="resume-work-item">
          <span class="resume-work-title">MEXX Daechi</span>
          <span class="resume-work-venue">Mathematics Teaching Assistant to Instructor 신경식</span>
          <span class="resume-work-meta">2026.01 – 2026.02 · <span style="white-space: nowrap">2026.08 – Present</span></span>
          <span class="resume-work-role">7 months</span>
        </li>

        <li class="resume-work-item">
          <span class="resume-work-title">MEXX Daechi</span>
          <span class="resume-work-venue">Science Teaching Assistant to Instructor 박헌진</span>
          <span class="resume-work-meta">2024.03 – Present</span>
          <span class="resume-work-role">2 years 10 months</span>
        </li>

        <li class="resume-work-item">
          <span class="resume-work-title">Saengkeu Academy, Daechi-dong</span>
          <span class="resume-work-venue">Mathematics Teaching Assistant</span>
          <span class="resume-work-meta">2025.06 – 2025.08</span>
          <span class="resume-work-role">2 months</span>
        </li>

        <li class="resume-work-item">
          <span class="resume-work-title">Private Tutoring</span>
          <span class="resume-work-venue">Biology Tutor for a High School Senior</span>
          <span class="resume-work-meta">2024.10 – 2025.06</span>
          <span class="resume-work-role">9 months</span>
        </li>

        <li class="resume-work-item">
          <span class="resume-work-title">GODIVA Café Pop-Up at Shinsegae Department Store</span>
          <span class="resume-work-venue">Pop-Up Store Staff</span>
          <span class="resume-work-meta">2024.02</span>
          <span class="resume-work-role">4 days</span>
        </li>

        <li class="resume-work-item">
          <span class="resume-work-title">Disney 100th Anniversary Pop-Up Store</span>
          <span class="resume-work-venue">Pop-Up Store Staff</span>
          <span class="resume-work-meta">2023.12 – 2024.01</span>
          <span class="resume-work-role">2 months</span>
        </li>

        <li class="resume-work-item">
          <span class="resume-work-title">GODIVA Café</span>
          <span class="resume-work-venue">Café Staff</span>
          <span class="resume-work-meta">2022.12 – 2023.01</span>
          <span class="resume-work-role">2 months</span>
        </li>
      </ul>
    </div>
  </div>
</dialog>

<script src="{{ '/assets/js/resume-experience.js' | relative_url }}" defer></script>

---

## Skills

<dl class="resume-grid resume-timeline">
  <div class="resume-row">
    <dt>GPA</dt>
    <dd>3.71</dd>
  </div>

  <div class="resume-row">
    <dt>Languages</dt>
    <dd>
      OPIc AL (August 28)<br>
      <span class="resume-work-role">(Fluent in English after living in the U.S. for 3½ years)</span><br>
      TOEIC 850 (Expired)
    </dd>
  </div>

  <div class="resume-row">
    <dt>Certifications</dt>
    <dd>SQLD (XX)<br>Linux Master Level 2 (XX)</dd>
  </div>

  <div class="resume-row">
    <dt>Scholarships</dt>
    <dd>
      Munju Scholarship Foundation (Fall 2025)<br>
      Beomeun Scholarship Foundation (Spring 2026)<br>
      Jongha Scholarship Association (Spring 2026–Winter 2027)
    </dd>
  </div>
</dl>

---

## Work

<ul class="resume-work-list" role="list">
  <li class="resume-work-item">
    <div class="resume-work-heading">
      <span class="resume-work-title">코딩 기반 AI Agent의 프로그래밍 언어별 토큰 사용량 및 작업 완료 시간 분석</span>
      <span class="resume-work-resources">
        <a
          class="resume-work-resource"
          href="{{ '/assets/resume/kcc2026.pdf' | relative_url }}"
          target="_blank"
          rel="noopener"
          aria-label="KCC 2026 paper PDF"
        >pdf</a>
      </span>
    </div>

    <span class="resume-work-venue">KCC 2026</span>
    <span class="resume-work-meta">Conference poster</span>
    <span class="resume-work-role">First Author · Presenter</span>
  </li>

  <li class="resume-work-item">
    <div class="resume-work-heading">
      <span class="resume-work-title">유사도 기반 검색을 적용한 AI Agent의 컨텍스트 윈도우 구성 및 성능 평가</span>
      <span class="resume-work-resources">
        <a
          class="resume-work-resource"
          href="{{ '/assets/resume/KSC2026.pdf' | relative_url }}"
          target="_blank"
          rel="noopener"
          aria-label="KSC 2026 paper PDF"
        >pdf</a>
      </span>
    </div>

    <span class="resume-work-venue">KSC 2026</span>
    <span class="resume-work-meta">Conference poster</span>
    <span class="resume-work-role">First Author · Presenter</span>
  </li>

  <li class="resume-work-item">
    <div class="resume-work-heading">
      <span class="resume-work-title"><em>StudyFinder</em> Project</span>
      <span class="resume-work-resources">
        <a
          class="resume-work-resource"
          href="https://github.com/seoyeon6894/algorithm-team3"
          target="_blank"
          rel="noopener"
          aria-label="StudyFinder GitHub repository"
        >git</a>
        <a
          class="resume-work-resource"
          href="{{ '/assets/resume/%EC%95%8C%EA%B3%A0%EB%A6%AC%EC%A6%98%20%EC%B5%9C%EC%A2%85%EB%B0%9C%ED%91%9C.pptx' | relative_url }}"
          target="_blank"
          rel="noopener"
          aria-label="StudyFinder presentation PPT"
        >ppt</a>
      </span>
    </div>

    <span class="resume-work-venue">Algorithm</span>
    <span class="resume-work-meta">Project</span>
    <span class="resume-work-role">PL · Experimentation · Presenter</span>
  </li>

  <li class="resume-work-item">
    <div class="resume-work-heading">
      <span class="resume-work-title">비켜비 Project</span>
      <span class="resume-work-resources">
        <a
          class="resume-work-resource"
          href="https://github.com/OSSP-2026-2-B"
          target="_blank"
          rel="noopener"
          aria-label="비켜비 GitHub organization"
        >git</a>
        <a
          class="resume-work-resource"
          href="{{ '/assets/resume/%EA%B3%B5%EA%B0%9CSW%ED%94%84%EB%A1%9C%EC%A0%9D%ED%8A%B8_%EC%B5%9C%EC%A2%85%EB%B0%9C%ED%91%9C.pptx' | relative_url }}"
          target="_blank"
          rel="noopener"
          aria-label="비켜비 presentation PPT"
        >ppt</a>
      </span>
    </div>

    <span class="resume-work-venue">Open Source Software</span>
    <span class="resume-work-meta">Project</span>
    <span class="resume-work-role">PM · Project Initiator & Developer · Presenter</span>
  </li>
</ul>

