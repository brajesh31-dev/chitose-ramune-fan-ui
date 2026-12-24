(() => {
  const chapters = [
      [
        'festival-photo-story',
        'Festival Photo Story',
        'Festival',
        'Arrange four original illustrated festival photos in a magazine collage, write captions, switch layout, export the story and undo edits.',
        'festival-photo-story.webp',
        'Festival'
      ],
      [
        'photo-print-sort',
        'Photo Print Sort',
        'Festival',
        'Arrange sample festival photo prints by title, time or favorite status.',
        'photo-print-sort.webp',
        'Festival'
      ],
      [
        'class-timetable',
        'Class Timetable',
        'Festival',
        'Add sample festival activities to a shared day and flag overlapping time windows.',
        'class-timetable.webp',
        'Festival'
      ],
      [
        'event-countdown',
        'Event Countdown',
        'Festival',
        'Calculate days between two selected sample festival dates.',
        'event-countdown.webp',
        'Festival'
      ],
      [
        'poster-size',
        'Poster Size',
        'Festival',
        'Preview the area and ratio of a sample festival poster.',
        'poster-size.webp',
        'Festival'
      ],
      [
        'festival-banner',
        'Festival Banner',
        'Festival',
        'Customize festival banner title, stripe color and stripe pitch in a live graphic preview.',
        'festival-banner.webp',
        'Festival'
      ],
      [
        'caption-notebook',
        'Caption Notebook',
        'Festival',
        'Edit sample captions for three photos and download the original caption collection.',
        'caption-notebook.webp',
        'Festival'
      ],
      [
        'picnic-blanket',
        'Picnic Blanket',
        'Picnic',
        'Lay out sample picnic blanket spots and count the chosen places.',
        'picnic-blanket.webp',
        'Picnic'
      ],
      [
        'lunch-portions',
        'Lunch Portions',
        'Picnic',
        'Calculate sample spare picnic portions from individual servings, guests and extra portions.',
        'lunch-portions.webp',
        'Picnic'
      ],
      [
        'canteen-queue',
        'Canteen Queue',
        'Picnic',
        'Manage sample canteen order numbers with first-in serving and undo.',
        'canteen-queue.webp',
        'Picnic'
      ],
      [
        'ramune-color',
        'Ramune Color',
        'Picnic',
        'Change the decorative color and label of an imaginary soda bottle graphic.',
        'ramune-color.webp',
        'Picnic'
      ],
      [
        'picnic-packing',
        'Picnic Packing',
        'Picnic',
        'Check sample picnic equipment, track item progress and reset.',
        'picnic-packing.webp',
        'Picnic'
      ],
      [
        'weather-schedule',
        'Weather Schedule',
        'Picnic',
        'Choose an imaginary weather scenario and see alternate sample festival activity cards.',
        'weather-schedule.webp',
        'Picnic'
      ],
      [
        'study-flashcards',
        'Study Flashcards',
        'Classroom',
        'Review original sample vocabulary flashcards, flip the answer and move through the deck.',
        'study-flashcards.webp',
        'Classroom'
      ],
      [
        'classroom-booklist',
        'Classroom Booklist',
        'Classroom',
        'Track sample classroom books still to read, with independent completion and filtering.',
        'classroom-booklist.webp',
        'Classroom'
      ],
      [
        'quote-card',
        'Quote Card',
        'Classroom',
        'Set original text, visual alignment and font size for a sample magazine quote card.',
        'quote-card.webp',
        'Classroom'
      ],
      [
        'whiteboard-tasks',
        'Whiteboard Tasks',
        'Classroom',
        'Add original sample class tasks, move them to complete and delete entries.',
        'whiteboard-tasks.webp',
        'Classroom'
      ],
      [
        'club-practice-time',
        'Club Practice Time',
        'Classroom',
        'Calculate sample club activity minutes across sessions and breaks.',
        'club-practice-time.webp',
        'Classroom'
      ],
      [
        'presentation-layout',
        'Presentation Layout',
        'Classroom',
        'Switch sample classroom presentation between split, title and stacked layouts.',
        'presentation-layout.webp',
        'Classroom'
      ],
      [
        'citrus-tile-pattern',
        'Citrus Tile Pattern',
        'Archive',
        'Cycle decorative citrus colors in a symmetric grid pattern.',
        'citrus-tile-pattern.webp',
        'Archive'
      ],
      [
        'photo-icon-match',
        'Photo Icon Match',
        'Archive',
        'Match pairs of sample festival symbols with keyboard-accessible memory cards.',
        'photo-icon-match.webp',
        'Archive'
      ],
      [
        'school-route-diagram',
        'School Route Diagram',
        'Archive',
        'Select an imaginary festival walking route and highlight its decorative map segments, not real navigation.',
        'school-route-diagram.webp',
        'Archive'
      ],
      [
        'album-bookmarks',
        'Album Bookmarks',
        'Archive',
        'Bookmark sample album pages without duplicates and export the sorted page list.',
        'album-bookmarks.webp',
        'Archive'
      ],
      [
        'festival-vote',
        'Festival Vote',
        'Archive',
        'Tally sample anonymous local votes for original festival options, with undo and no external submissions.',
        'festival-vote.webp',
        'Archive'
      ],
      [
        'invitation-preview',
        'Invitation Preview',
        'Archive',
        'Compose and preview a fictional school festival invitation without sending it.',
        'invitation-preview.webp',
        'Archive'
      ]
    ],
    q = (s) => document.querySelector(s),
    iframe = q('#demo'),
    search = q('#search');
  let active = chapters[0][0],
    group = '',
    observer;
  const nodes = [];
  function select(ch) {
    active = ch[0];
    q('#preview-title').textContent = ch[1];
    q('#preview-desc').textContent = ch[3];
    q('#standalone').href = ch[0] + '/';
    iframe.title = ch[1] + ' interactive preview';
    iframe.src = ch[0] + '/index.html';
    nodes.forEach(({ ch, c, b }) => {
      c.dataset.active = String(ch[0] === active);
      b.setAttribute('aria-pressed', String(ch[0] === active));
    });
  }
  function create(ch, i) {
    const c = document.createElement('article'),
      img = document.createElement('img'),
      copy = document.createElement('div'),
      small = document.createElement('small'),
      title = document.createElement('h3'),
      p = document.createElement('p'),
      actions = document.createElement('div'),
      b = document.createElement('button'),
      link = document.createElement('a');
    c.className = 'card';
    img.src = ch[0] + '/assets/' + ch[4];
    img.alt = 'Original fan-inspired ' + ch[1] + ' illustration';
    img.loading = 'lazy';
    copy.className = 'card-copy';
    small.textContent = String(i + 1).padStart(2, '0') + ' / ' + ch[2];
    title.textContent = ch[1];
    p.textContent = ch[3];
    actions.className = 'card-actions';
    b.type = 'button';
    b.textContent = 'Try chapter';
    b.setAttribute('aria-label', 'Try ' + ch[1]);
    b.addEventListener('click', () => {
      select(ch);
      q('#preview').scrollIntoView({
        behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'instant' : 'smooth'
      });
      q('#preview-title').setAttribute('tabindex', '-1');
      q('#preview-title').focus({ preventScroll: true });
    });
    link.href = ch[0] + '/';
    link.textContent = 'Open standalone ↗';
    actions.append(b, link);
    copy.append(small, title, p, actions);
    c.append(img, copy);
    q('#cards').append(c);
    nodes.push({ ch, c, b });
  }
  chapters.forEach(create);
  function filter() {
    const term = search.value.toLowerCase().trim();
    let n = 0;
    nodes.forEach(({ ch, c }) => {
      const show = (!group || ch[5] === group) && ch.join(' ').toLowerCase().includes(term);
      c.hidden = !show;
      if (show) n++;
    });
    q('#count').textContent =
      n + ' ' + (n === 1 ? 'chapter' : 'chapters') + (term || group ? ' found' : '');
  }
  for (const name of ['All', ...new Set(chapters.map((x) => x[5]))]) {
    let b = document.createElement('button');
    b.type = 'button';
    b.textContent = name;
    b.setAttribute('aria-pressed', String(name === 'All'));
    b.addEventListener('click', () => {
      group = name === 'All' ? '' : name;
      for (const btn of q('#filters').children) btn.setAttribute('aria-pressed', String(btn === b));
      filter();
    });
    q('#filters').append(b);
  }
  search.addEventListener('input', filter);
  function fit() {
    try {
      const doc = iframe.contentDocument,
        m = doc?.querySelector('main');
      if (!m) return;
      m.style.minHeight = '0';
      const h = Math.ceil(m.getBoundingClientRect().height);
      if (h > 0 && Math.abs(iframe.clientHeight - h) > 2)
        iframe.style.height = Math.max(450, h) + iframe.offsetHeight - iframe.clientHeight + 'px';
    } catch {}
  }
  iframe.addEventListener('load', () => {
    observer?.disconnect();
    try {
      const m = iframe.contentDocument?.querySelector('main');
      if (!m) return;
      fit();
      observer = new ResizeObserver(fit);
      observer.observe(m);
    } catch {}
  });
  window.addEventListener('resize', fit);
  select(chapters[0]);
  filter();
})();
