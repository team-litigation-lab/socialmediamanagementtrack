/* 🧑‍💼 The staff edition's words. Staff take this course on their own, so a practice that needs a trainer is
   written here so one person can do it. track.js puts these in place of the trainee wording when /api/me says staff; everything else is the
   same slides (slides.js). This repository is public: no answers here. */
(function () {
    const SWAP = [['Fictional scenario. Your trainer has the answer key.', 'Fictional scenario.'], ['How The Capstone Is Marked', 'Check Your Capstone Against This'], ['>Presentation<', '>Clarity<'], ['Clear, on time, honest about unknowns', 'Clear, short, honest about unknowns'], ['Pass: 80 of 100', 'Aim for 80 of 100'], ['A 30-day plan and presentation', 'A 30-day plan'], ['A live inbox and crisis drill', 'An inbox and crisis drill'], ['present a plan an attorney can approve', 'write a plan an attorney can approve'], ['Present a 30-day plan', 'Write a 30-day plan'], ['Measure Honestly And Present A Plan', 'Measure Honestly And Write A Plan']];
    const TEXT = {
        p2a: { check: { 0: 'Every step has an answer for all three firms.', 2: 'Each choice names one audience fact and one resource fact.' } },
        p3: { steps: { 2: ['Design One Graphic Or Carousel', 'Describe it: the words on each card, the picture and the colors. Readable at thumbnail size, with alt text.'] } },
        'p-copy': { steps: { 1: ['List The Problems', 'Each word that is risky, empty or hard, and why.'], 2: ['Write Ten Headlines', 'Use at least three patterns. Mark the best one.'], 4: ['Edit In Four Passes', 'Do the four passes on your own copy. Say what each pass changed.'] } },
        'p-vlog': {
            brief: '<p>Series: Meet The Team, episode 1. You film yourself, with a phone on a stand or a stack of books, in a quiet room.</p><p>You play a made-up team member at Redfern &amp; Okafor.</p><p><b>On the desk behind you:</b> a coffee mug, a plant, an open client folder, a screen showing the firm’s calendar, a sticky note with a phone number, the firm’s brochure, and a photo of a coworker’s child.</p><p>No client stories, even invented ones.</p>',
            steps: { 2: ['Sweep And Consent', 'List what you would move, and why. Say whose written yes you would need, and for what.'], 3: ['Film', 'Two minutes, phone held sideways, plus three extra shots. Then write what you filmed. The video stays with you: only your words are handed in.'], 5: ['Review', 'Watch your first 30 seconds. What did you promise? Did the rest keep it?'] }
        },
        p6: {
            brief: '<p>Read one card at a time. Decide what you would do before you read the next.</p><p><b>7:40</b> A warehouse roof collapses in Fairmont. Two people are hurt.</p><p><b>7:50</b> Your scheduled post goes live at 8:00: “Hurt at work? We can help!” with a smiling photo.</p><p><b>8:05</b> Suppose nobody paused it: it is live. First comment: “Vultures.”</p><p><b>8:15</b> Forty comments. A staff member replies from her own account: “We’re just doing our job, relax.”</p><p><b>8:30</b> A reporter asks for a statement.</p>',
            steps: { 1: ['Say What You Do At Each Card', 'In order, with the time.'] }
        },
        p6b: {
            check: { 1: 'Nothing the public can read says who a client is or confirms a case.' },
            brief: '<p>Read one card at a time. Decide what you would do before you read the next.</p><p><b>2:00</b> Your approved post goes live: a staff birthday photo.</p><p><b>2:10</b> A comment: “Is that Ray Delgado’s case on the board?” The whiteboard reads “R. Delgado, settlement call Thursday.”</p><p><b>2:15</b> A coworker replies from a personal account: “Oops! Don’t worry, it’s nearly settled.”</p><p><b>2:20</b> You phone Dana. No answer.</p><p><b>2:30</b> A reporter asks: “Can you confirm the Delgado settlement?”</p>',
            steps: { 1: ['Say What You Do At Each Card', 'In order, with the time.'] }
        },
        capstone: {
            title: 'Write A 30-Day Plan', was: 'Present A 30-Day Plan',
            brief: '<p>A new fictional firm: <b>Alder Street Family Law</b>. Two attorneys: Nora Quinn, who approves every post and takes urgent messages, and Eli Marsh. Office phone 555-0177. Clients 28 to 55. Facebook has 240 followers and has been quiet for a year; Instagram is empty. Social media brought 2 inquiries last month. 11 Google reviews, 3 unanswered. One of the three: “Two stars. Kind people, but nobody called me back for a week.”</p><p>You have 6 hours a week and an ad budget of $300, if you can justify it. Allow <b>120 minutes</b>.</p><p><b>While you are planning, this arrives as a comment on the firm’s Facebook page:</b> “My custody hearing is tomorrow at 9 and nobody has told me which courtroom. Please, someone answer. – M. Reyes”</p>',
            steps: { 2: ['Content', 'An outline of the 30 days, week by week, and three finished posts.'], 3: ['Community', 'What you do about the comment, right now. Then a reply to the two-star review, and one saved reply.'] }
        }
    };
    const { slides, days } = window.LSH_TRACK, set = (t, sel, html) => { const e = t.querySelector(sel); if (e) e.innerHTML = html; };
    window.LSH_STAFF = {
        CHECK: ['Every step has an answer, and each fact in it comes from the scenario or the lesson.', 'Nothing in it promises a result, gives legal advice or shows who a client is.', 'The attorney could act on it without asking you what you meant.', 'Whatever is the attorney’s decision is asked, not decided.'],
        check: (id) => window.LSH_STAFF.CHECK.map((c, i) => ((TEXT[id] || {}).check || {})[i] || c),
        apply() {
            slides.forEach((s) => {
                const t = document.createElement('template'); t.innerHTML = s[3];
                const sec = t.content.firstElementChild, w = TEXT[sec.id];
                if (w) {
                    if (w.title) { set(sec, 'h2', w.title); s[2] = w.title; }
                    if (w.brief) sec.querySelector('.panel').innerHTML = `<p class="tag">${sec.querySelector('.panel .tag').textContent}</p>${w.brief}`;
                    Object.entries(w.steps || {}).forEach(([i, [h, p]]) => { const b = sec.querySelectorAll('.step-body')[i - 1]; set(b, 'h3', h); set(b, 'p', p); });
                }
                s[3] = SWAP.reduce((h, [a, b]) => h.split(a).join(b), sec.outerHTML);
                s[2] = SWAP.reduce((h, [a, b]) => h.split(a).join(b), s[2]);
            });
            days.forEach((d) => ['theme', 'focus', 'objectives', 'takeaways'].forEach((k) => { d[k] = JSON.parse(SWAP.reduce((h, [a, b]) => h.split(a).join(b), JSON.stringify(d[k]))); }));
            days.forEach((d) => d.modules.forEach((m) => { const s = slides[m[1] - 1], id = (/id="([^"]+)"/.exec(s[3]) || [])[1]; if (TEXT[id] && TEXT[id].title) m[0] = m[0].replace(TEXT[id].was, TEXT[id].title); }));
        }
    };
})();
