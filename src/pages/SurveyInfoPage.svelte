<script>
  import { onMount, tick } from 'svelte';
  import StoryNav from '../lib/StoryNav.svelte';

  const sections = [
    { id: 'overview', shortLabel: 'Survey overview' },
    { id: 'reading-the-evidence', shortLabel: 'How to read the evidence' },
    { id: 'research-and-resources', shortLabel: 'Research and resources' },
    { id: 'method', shortLabel: 'Method' },
    { id: 'citation', shortLabel: 'How to cite' },
    { id: 'research-team', shortLabel: 'Research team' },
    { id: 'partners-and-funders', shortLabel: 'Partners and funders' }
  ];

  const videos = [
    { id: '7iFT1_LytcQ', title: 'South Sudan is not North Korea or Uganda — Dr. Jan Pospisil' },
    { id: 'bUTSIfMiMK4', title: 'Elections are better than the alternative — Dr. Jan Pospisil' }
  ];
  let activeVideo = $state(null);
  let contents = $state();

  onMount(() => {
    const scope = contents.parentElement;
    const header = document.querySelector('.site-header');
    const toggle = contents.querySelector('.story-nav-toggle');
    const updateOffsets = () => {
      const headerHeight = header?.getBoundingClientRect().height ?? 0;
      scope.style.setProperty('--survey-header-height', `${headerHeight}px`);
      scope.style.setProperty('--survey-anchor-offset', `${headerHeight + toggle.offsetHeight + 12}px`);
    };
    updateOffsets();
    const observer = new ResizeObserver(updateOffsets);
    if (header) observer.observe(header);
    observer.observe(toggle);

    // The app renders the anchor targets after the browser loads the URL.
    const target = document.getElementById(location.hash.slice(1));
    const frame = requestAnimationFrame(() => {
      if (target && scope.contains(target)) target.scrollIntoView({ behavior: 'instant' });
    });

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      scope.style.removeProperty('--survey-header-height');
      scope.style.removeProperty('--survey-anchor-offset');
    };
  });

  async function playVideo(id, event) {
    const player = event.currentTarget.parentElement;
    activeVideo = id;
    await tick();
    player.querySelector('iframe')?.focus();
  }
</script>

<section class="survey-info-hero">
  <p class="eyebrow"><a href="./">Public views on elections</a> · About the survey</p>
  <h1>About the Perceptions of Peace Survey</h1>
  <p class="lede">What the survey covers, how we calculate the figures and how to read the results.</p>
  <div class="survey-facts" aria-label="Survey at a glance">
    <div><strong>7</strong><span>survey waves</span></div>
    <div><strong>2021–2026</strong><span>fieldwork period</span></div>
    <div><strong>27,203</strong><span>adult interviews</span></div>
    <div><strong>29</strong><span>recorded survey locations</span></div>
    <div><strong>November 2026</strong><span>data last updated</span></div>
  </div>
</section>

<div class="story-layout">
  <div class="survey-contents" bind:this={contents}>
    <StoryNav {sections} />
  </div>
  <div class="story-flow">

<section id="overview" class="survey-page-section" tabindex="-1" aria-labelledby="overview-title">
  <div>
    <p class="section-number">Survey overview</p>
    <h2 id="overview-title">Recording everyday experiences and views of peace</h2>
  </div>
  <div class="survey-overview-copy">
    <p>The Perceptions of Peace in South Sudan series records daily experiences of safety and views on peace and conflict, elections, governance and security arrangements, trust in public authorities, civic space, national identity, social cohesion, displacement, humanitarian assistance and the regional effects of the war in Sudan.</p>
    <p>Wave 7 added 4,526 interviews conducted in two phases: February–April and August–September 2026.</p>
  </div>
</section>

<section id="reading-the-evidence" class="survey-page-section" tabindex="-1" aria-labelledby="reading-title">
  <div>
    <p class="section-number">How to read the evidence</p>
    <h2 id="reading-title">Four things to keep in mind</h2>
  </div>
  <div class="survey-info-grid">
    <article><h3>Surveyed places, not a national estimate</h3><p>The results describe respondents in the locations covered by the survey. They should not be read as estimates for every person or every area of South Sudan.</p></article>
    <article><h3>Different people in each period</h3><p>Each wave interviewed a new cross-section. A trend shows how responses differed between survey periods, not how the same people changed their minds.</p></article>
    <article><h3>Expectations are not predictions</h3><p>When respondents say violence, fraud or war is likely, they are reporting a perception. The survey does not predict what will happen.</p></article>
    <article><h3>Questions are shown separately</h3><p>Comparisons between two questions do not establish that the same individual gave both answers unless the analysis explicitly says so.</p></article>
  </div>
</section>

<section id="research-and-resources" class="survey-page-section survey-resources-section" tabindex="-1" aria-labelledby="resources-title">
  <div>
    <p class="section-number">Research and resources</p>
    <h2 id="resources-title">Publications, analysis and video</h2>
  </div>
  <div class="survey-resources-grid">
    <div class="resources-group">
      <h3>Research publications</h3>
      <ul class="resources-list">
        <li>
          <a href="https://peacerep.org/publication/in-the-dock-public-perceptions-of-the-trial-of-riek-machar/" target="_blank" rel="noreferrer">In the Dock: Public Perceptions of the Trial of Riek Machar</a>
          <time class="resource-date" datetime="2026-12-10">10 Dec 2026</time>
        </li>
        <li>
          <a href="https://peacerep.org/publication/a-state-of-flux-public-perceptions-of-governance-in-south-sudan/" target="_blank" rel="noreferrer">A State of Flux: Public Perceptions of Governance in South Sudan</a>
          <time class="resource-date" datetime="2026-12-10">10 Dec 2026</time>
        </li>
        <li>
          <a href="https://peacerep.org/publication/living-with-less-public-perceptions-of-foreign-aid-cuts-in-south-sudan/" target="_blank" rel="noreferrer">Living with Less: Public Perceptions of Foreign Aid Cuts in South Sudan</a>
          <time class="resource-date" datetime="2026-12-10">10 Dec 2026</time>
        </li>
        <li>
          <a href="https://peacerep.org/publication/trends-in-civic-space-and-elections-in-south-sudan-2026/" target="_blank" rel="noreferrer">Trends in Civic Space and Elections in South Sudan 2026</a>
          <time class="resource-date" datetime="2026-10-30">30 Oct 2026</time>
        </li>
      </ul>
      <details class="resources-more">
        <summary>
          <span class="resources-show-more">Show more <span aria-hidden="true">+</span></span>
          <span class="resources-show-less">Show less <span aria-hidden="true">−</span></span>
        </summary>
        <ul class="resources-list">
          <li><a href="https://peacerep.org/publication/trends-in-civic-space-and-elections-in-south-sudan/" target="_blank" rel="noreferrer">Trends in Civic Space and Elections in South Sudan</a></li>
          <li><a href="https://peacerep.org/publication/elections-and-civic-space-in-south-sudan/" target="_blank" rel="noreferrer">Elections and Civic Space in South Sudan</a></li>
          <li><a href="https://peacerep.org/publication/perceptions-of-national-elections-in-south-sudan/" target="_blank" rel="noreferrer">Perceptions of National Elections in South Sudan</a></li>
          <li><a href="https://peacerep.org/publication/elections-perceptions-of-peace-in-south-sudan/" target="_blank" rel="noreferrer">Elections: Perceptions of Peace in South Sudan</a></li>
        </ul>
      </details>
      <a class="resources-explore" href="https://peacerep.org/perceptions-peace-south-sudan/" target="_blank" rel="noreferrer">Explore all publications <span aria-hidden="true">→</span></a>
    </div>
    <div class="resources-group">
      <h3>Analysis and commentary</h3>
      <ul class="resources-list">
        <li>
          <a href="https://peacerep.org/2026/12/10/civic-space-elections-and-public-perceptions-in-south-sudan-key-findings/" target="_blank" rel="noreferrer">Civic Space, Elections and Public Perceptions in South Sudan: Key Findings</a>
          <time class="resource-date" datetime="2026-12-10">10 Dec 2026</time>
        </li>
        <li><a href="https://peacerep.org/2026/09/28/in-the-caretaker-trap-the-legal-end-of-south-sudans-transition/" target="_blank" rel="noreferrer">In the Caretaker Trap: The Legal End of South Sudan's Transition</a></li>
        <li><a href="https://peacerep.org/2026/07/08/south-sudan-at-15/" target="_blank" rel="noreferrer">South Sudan at 15</a></li>
      </ul>
    </div>
  </div>
  <div class="resources-group resources-videos">
    <h3>Videos</h3>
    <p class="resource-video-note">YouTube only loads when you select Play video.</p>
    <div class="resource-video-list">
      {#each videos as video (video.id)}
        <article class="resource-video">
          <h4>{video.title}</h4>
          <div class="resource-video-player">
            {#if activeVideo === video.id}
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1`}
                title={video.title}
                referrerpolicy="strict-origin-when-cross-origin"
                allow="autoplay; encrypted-media; picture-in-picture"
                allowfullscreen
              ></iframe>
            {:else}
              <button
                type="button"
                class="resource-video-play"
                aria-label={`Play video: ${video.title}`}
                onclick={(event) => playVideo(video.id, event)}
              >
                <span class="resource-video-play-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="24" height="24" focusable="false">
                    <path fill="currentColor" d="M9 5v14l11-7z" />
                  </svg>
                </span>
                Play video
              </button>
            {/if}
          </div>
          <a
            class="resource-video-link"
            href={`https://www.youtube.com/watch?v=${video.id}`}
            aria-label={`Watch on YouTube: ${video.title}`}
            target="_blank"
            rel="noreferrer"
          >Watch on YouTube</a>
        </article>
      {/each}
    </div>
  </div>
</section>

<section id="method" class="survey-page-section" tabindex="-1" aria-labelledby="method-title">
  <div>
    <p class="section-number">Method</p>
    <h2 id="method-title">How the figures are produced</h2>
  </div>
  <dl class="survey-method-list">
    <div><dt>Percentages</dt><dd>Unweighted shares of valid responses. Unanswered and blank cases are excluded from the percentage and reported alongside detailed results.</dd></div>
    <div><dt>Survey waves</dt><dd>Seven cross-sectional rounds conducted between 2021 and 2026. The exact period is shown with each result.</dd></div>
    <div><dt>Maps</dt><dd>Points represent named survey locations, not respondent addresses. Blank areas were not surveyed and do not indicate zero responses.</dd></div>
    <div><dt>Question wording</dt><dd>Some answer choices changed as the electoral timetable changed. Where this affects comparison, results are presented wave by wave.</dd></div>
  </dl>
</section>

<section id="citation" class="survey-page-section survey-citation" tabindex="-1" aria-labelledby="citation-title">
  <div>
    <p class="section-number">Using the data</p>
    <h2 id="citation-title">How to cite the survey</h2>
  </div>
  <div>
    <p class="citation-text">Pospisil, Jan, David Deng, Sophia Dawkins, and Christopher Oringa. 2025. “Perceptions of Peace in South Sudan Surveys.” Harvard Dataverse. https://doi.org/10.7910/DVN/E5VXV4.</p>
    <a class="primary-link" href="https://doi.org/10.7910/DVN/E5VXV4" target="_blank" rel="noreferrer">View the dataset and citation <span aria-hidden="true">→</span></a>
    <div class="survey-related-links"><a href="https://peacerep.org/about/countries/south-sudan/" target="_blank" rel="noreferrer">Learn about PeaceRep’s South Sudan research</a><a href="https://peacerep.org/country-findings/south-sudan/" target="_blank" rel="noreferrer">Explore South Sudan findings</a></div>
  </div>
</section>

<section id="research-team" class="survey-page-section" tabindex="-1" aria-labelledby="team-title">
  <div>
    <p class="section-number">Research team</p>
    <h2 id="team-title">The people behind the survey</h2>
  </div>
  <div class="survey-team-copy">
    <p>The survey is led by Dr Jan Pospisil and conducted in collaboration with Detcro, the United States Institute of Peace and partners. It is a core component of PeaceRep's South Sudan programme.</p>
    <dl class="team-list">
      <div><dt>Principal investigator</dt><dd>Jan Pospisil</dd></div>
      <div><dt>Research team</dt><dd>David Deng, Christopher Oringa, Sophia Dawkins</dd></div>
      <div><dt>Data</dt><dd>Niamh Henry</dd></div>
    </dl>
  </div>
</section>

<section id="partners-and-funders" class="survey-page-section" tabindex="-1" aria-labelledby="partners-title">
  <div>
    <p class="section-number">Partners and funders</p>
    <h2 id="partners-title">Support and acknowledgements</h2>
  </div>
  <div>
    <p class="partners-note">Supported by UK International Development, the United States Institute of Peace, the European Union and the Friedrich-Ebert-Stiftung South Sudan office. The views expressed do not necessarily reflect the official policies of the supporting organisations or the UK Government.</p>
    <div class="partner-logos">
      <a href="https://peacerep.org" target="_blank" rel="noreferrer"><img class="logo-peacerep" src="/peacerep-logo.png" alt="PeaceRep" /></a>
      <a href="https://detcro.org" target="_blank" rel="noreferrer"><img class="logo-detcro" src="/detcro-logo.png" alt="Detcro" /></a>
      <img class="logo-eu" src="/eu-funded.png" alt="Funded by the European Union" />
    </div>
  </div>
</section>
  </div>
</div>
