#!/usr/bin/perl
# Generates the case-study pages in the new design.
# Usage: perl tools/gen-projects.pl docs/projects
# Rich case studies (e.g. sMile) keep their body in tools/content/*.html.
use strict; use warnings; use utf8;
use FindBin qw($Bin);
binmode STDOUT, ':utf8';
my $out = shift or die "usage: $0 <projects dir>\n";

my @labels = (['overview','Overview'],['problem','The opportunity'],['approach','Design decisions'],['outcome','Final delivery']);

my @p = (
 { slug=>'smile-last-mile-delivery', over=>'Android App · Logistics', title=>'sMile — A last-mile delivery app',
   dek=>'An Android app that lets delivery executives pick up, deliver and prove delivery of micro-finance orders in remote villages — even without signal.',
   chips=>['UX Research','Interaction Design','UI Design','Prototyping'],
   img=>'smile/cover-app.jpg', w=>1600, h=>840, fit=>'cover',
   alt=>'Three sMile screens — Orders, Home and Proof of delivery — on a blue background', sub=>'Last-mile delivery app',
   link=>{ href=>'', label=>'Download from Play Store' },
   facts=>[['Client','Nexus Innovative Solutions Pvt Ltd, Chennai'],['Role','UX/UI designer'],['Year','2018'],['Duration','3 months'],['Platform','Android'],['Status','Shipped on Google Play']],
   html_file=>'content/smile.html',
   toc=>[['overview','Overview'],['problem','Problem statement'],['research','User research'],['architecture','Architecture'],['flow','User flow'],['sketches','Sketch &amp; lo-fi screens'],['visual','Visual craft &amp; components'],['screens','Key screens'],['offline','Designing for offline'],['outcomes','Milestones &amp; outcomes']] },
 { slug=>'totswap-kids-clothing-marketplace', over=>'iPhone App · Marketplace', title=>'TotSwap — Buy and resell kids’ clothes',
   dek=>'An iPhone app for parents to buy good-quality second-hand children’s clothing and resell what their kids have outgrown — with trust built into every step.',
   chips=>['UX Research','Wireframing','Usability Testing','Prototyping','UI Design'],
   img=>'totswap/cover.jpg', w=>1600, h=>840, fit=>'cover', nofigure=>1,
   alt=>'Three TotSwap screens — Shop, Home and Product — on a soft pink background', sub=>'Kids’ clothing marketplace',
   link=>{ href=>'', label=>'View Figma prototype' },
   facts=>[['Context','Google UX Design Certificate'],['Role','UX designer'],['Year','2024–25 · Redesign 2026'],['Duration','About 4 months'],['Platform','iOS (iPhone)'],['Tools','Figma']],
   html_file=>'content/totswap.html',
   toc=>[['overview','Overview'],['problem','Problem statement'],['research','User research'],['wireframes','Wireframes &amp; prototype'],['testing','Usability studies'],['redesign','Why redesign'],['flow','User flow'],['sketches','Sketch &amp; lo-fi screens'],['visual','Visual craft &amp; components'],['screens','Key screens'],['trust','Designing for trust'],['outcomes','Outcomes &amp; learnings']] },
 { slug=>'folio-grid', over=>'Collection · Web', title=>'FolioGrid',
   dek=>'A curated collection of developer websites.',
   chips=>['Curated collection','Web'], img=>'projects/folio-grid.png', w=>1245, h=>798, fit=>'cover',
   alt=>'FolioGrid website collection', sub=>'Curated developer websites',
   h2=>['FolioGrid','What needed to change?','Make the central idea easy to explore.','A focused project outcome.'],
   body=>['FolioGrid curates developer websites in one place, making it easier to explore the range of ways people present their work online.',
          'Finding useful portfolio inspiration often means searching across many unrelated sources. A focused collection makes relevant examples easier to discover.',
          'The experience is centered on browsing a visual grid of websites. Each entry is treated as inspiration to explore, with the collection itself doing the organizing.',
          'A curated browsing experience for developer portfolios and website inspiration.'] },
 { slug=>'glassify', over=>'Research · Interface Design', title=>'Glassify',
   dek=>'Exploring how mobile interface patterns can translate to smart glasses.',
   chips=>['Research','Smart glasses'], img=>'projects/nreal-air-model.png', w=>1200, h=>687, fit=>'contain',
   alt=>'Smart glasses interface concept', sub=>'Mobile UI to Smartglass UI',
   h2=>['Glassify','What needed to change?','Make the central idea easy to explore.','A focused project outcome.'],
   body=>['Glassify explores the move from mobile UI to smartglass UI, considering how familiar interface ideas can be adapted to a different display and context.',
          'A mobile screen gives people a familiar, contained surface. Smart glasses change that relationship between interface, attention, and the surrounding world.',
          'The project frames the experience around translating mobile UI patterns for a wearable display, keeping the change in form factor at the center of the design exploration.',
          'A research-led exploration of mobile interface patterns in a smart-glass context.'] },
 { slug=>'halal-corner', over=>'Mobile App · Next.js', title=>'Halal Corner',
   dek=>'A halal restaurant discovery app powered by Google Places.',
   chips=>['Next.js','Google Places API'], img=>'projects/halal-corner.png', w=>3840, h=>3277, fit=>'contain',
   alt=>'Halal Corner restaurant discovery app', sub=>'Halal restaurant discovery',
   h2=>['Halal Corner','What needed to change?','Make the central idea easy to explore.','A focused project outcome.'],
   body=>['Halal Corner helps people discover halal restaurants nearby, using Google Places to find places around them.',
          'People looking for halal food need a direct way to discover relevant restaurants near their current location.',
          'The app uses the Google Places API to surface nearby restaurant options, with discovery and location at the center of the experience.',
          'A mobile app concept for halal restaurant discovery. Built with Next.js and the Google Places API.'] },
 { slug=>'artisan', over=>'Web App · AI', title=>'Artisan',
   dek=>'Generate, customize, and export marketing and portfolio sites with AI.',
   chips=>['Next.js','tRPC','Supabase','Prisma','Tailwind','OpenAI API'], img=>'projects/artisan.png', w=>3024, h=>1702, fit=>'cover',
   alt=>'Artisan AI website generator', sub=>'AI website generator',
   h2=>['Artisan','What needed to change?','Make the central idea easy to explore.','A focused project outcome.'],
   body=>['Artisan generates marketing and portfolio sites with AI. Users can customize a design and export React and Tailwind code from one place.',
          'Starting a polished marketing or portfolio site takes time across both design and implementation. Artisan brings generation, customization, and code export into a single workflow.',
          'The product connects AI-assisted generation with hands-on customization, then provides a one-button export to React and Tailwind.',
          'Artisan won Best Project at 23rd STePS and the NUS Computing Innovation Prize 2024. The stack included Next.js, tRPC, Supabase, Prisma, Tailwind, and the OpenAI API.'] },
 { slug=>'confessions-of-a-cs3216-survivor', over=>'Writing · CS3216', title=>'Confessions of a CS3216 Survivor',
   dek=>'Reflections on a fast-paced course in software product engineering.',
   chips=>['Article','NUS'], img=>'projects/cs3216-article.png', w=>800, h=>533, fit=>'cover',
   alt=>'CS3216 course project presentation', sub=>'Writing',
   h2=>['Confessions of a CS3216 Survivor','What needed to change?','Make the central idea easy to explore.','A focused project outcome.'],
   body=>['A reflection on CS3216, an undergraduate course in software product engineering at NUS. The article looks back at guest lectures, assignments, and the final project.',
          'The course compresses a wide range of product and engineering work into a short period, making the experience as much about learning to work through uncertainty as it is about building.',
          'The story moves through the course experience: product design, AI innovation, presentations, teamwork, and the final project, alongside the lessons learned along the way.',
          'A personal account of the work, people, and learning moments that made the course memorable.'] },
 { slug=>'what-can-we-learn-from-tailwind', over=>'Talk · Tailwind', title=>'What can we learn from Tailwind?',
   dek=>'A lightning talk about lessons from Tailwind.',
   chips=>['Lightning talk','Tailwind'], poster=>'Tailwind<br>takeaways', sub=>'Talk',
   h2=>['What can we learn from Tailwind?','What needed to change?','Make the central idea easy to explore.','A focused project outcome.'],
   body=>['A lightning talk centered on the question: what can we learn from Tailwind?',
          'The talk uses Tailwind as a starting point for a focused discussion of what its approach can teach us.',
          'A concise talk format keeps the idea focused and accessible.',
          'A short-form talk sharing takeaways inspired by Tailwind.'] },
);

my $sprite = <<'SVG';
<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">
  <symbol id="i-arrow" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M13 6l6 6-6 6"/></symbol>
  <symbol id="i-github" viewBox="0 0 24 24"><path fill="currentColor" d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></symbol>
  <symbol id="i-x" viewBox="0 0 24 24"><path fill="currentColor" d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.17h1.7L7.4 4.74H5.58l11.09 14.43Z"/></symbol>
  <symbol id="i-linkedin" viewBox="0 0 24 24"><path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></symbol>
</svg>
SVG

my $header = <<'HTML';
<header class="header">
  <div class="wrap">
    <nav class="nav" aria-label="Primary">
      <a class="brand" href="../index.html" aria-label="Dany Jeshwar, home">Dany Jeshwar<span class="dot" aria-hidden="true">.</span></a>
      <ul class="nav-links">
        <li><a href="../index.html#work">Projects</a></li>
        <li><a href="../index.html#tools">Tools</a></li>
        <li><a href="../index.html#skills">Skills</a></li>
        <li><a href="../index.html#about">About</a></li>
      </ul>
      <div class="nav-right">
        <a class="icon-btn" href="https://github.com/danyjeshwar-ux" target="_blank" rel="noopener noreferrer">
          <svg aria-hidden="true"><use href="#i-github"/></svg><span class="sr-only">GitHub (opens in a new tab)</span>
        </a>
        <a class="icon-btn" href="https://x.com/dany_jeshwar" target="_blank" rel="noopener noreferrer">
          <svg aria-hidden="true"><use href="#i-x"/></svg><span class="sr-only">X (opens in a new tab)</span>
        </a>
        <a class="icon-btn" href="https://www.linkedin.com/in/dany-jeshwar/" target="_blank" rel="noopener noreferrer">
          <svg aria-hidden="true"><use href="#i-linkedin"/></svg><span class="sr-only">LinkedIn (opens in a new tab)</span>
        </a>
        <span class="divider" aria-hidden="true"></span>
        <button class="icon-btn theme-toggle" type="button" aria-label="Switch to light theme">
          <svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>
          <svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></g></svg>
        </button>
      </div>
    </nav>
    <nav class="mobile-links" aria-label="Sections">
      <a href="../index.html#work">Projects</a>
      <a href="../index.html#tools">Tools</a>
      <a href="../index.html#skills">Skills</a>
      <a href="../index.html#about">About</a>
    </nav>
  </div>
</header>
HTML

my $total = sprintf '%02d', scalar @p;
for my $i (0..$#p) {
  my $d = $p[$i];
  my $n = $p[($i + 1) % @p];
  my $num = sprintf '%02d', $i + 1;

  my $figure = "";
  if ($d->{nofigure}) {
    # No hero banner (the page leads with its own media).
  } elsif ($d->{poster}) {
    $figure = qq{<figure class="case-figure poster" aria-hidden="true"><span>$d->{poster}</span></figure>};
  } else {
    my $cls = $d->{fit} eq 'contain' ? 'case-figure contain' : 'case-figure';
    $figure = qq{<figure class="$cls"><img src="../assets/images/$d->{img}" alt="$d->{alt}" width="$d->{w}" height="$d->{h}" fetchpriority="high"></figure>};
  }

  my $chips = join "\n", map { qq{          <li>$_</li>} } @{ $d->{chips} };

  # Normalise sections: rich projects define `secs`; the rest use the 4 standard ones.
  my @secs = $d->{html_file} ? () : $d->{secs} ? @{ $d->{secs} } : map {
    { id=>$labels[$_][0], label=>$labels[$_][1], h2=>$d->{h2}[$_], body=>[$d->{body}[$_]],
      ($_ == 2 ? (callout=>$d->{dek}) : ()) }
  } 0..3;

  my $toc = join "\n", map {
    my $k = $_;
    sprintf qq{            <li><a href="#%s"><span class="n" aria-hidden="true">%02d</span>%s</a></li>}, $secs[$k]{id}, $k + 1, $secs[$k]{label}
  } 0..$#secs;

  my $sections = '';
  for my $k (0..$#secs) {
    my $s = $secs[$k];
    my $id = $s->{id};
    my $sn = sprintf '%02d', $k + 1;
    my $inner = join "\n", map { qq{          <p>$_</p>} } @{ $s->{body} };
    if ($s->{list}) {
      $inner .= qq{\n          <ul class="case-list">\n} . join("\n", map { qq{            <li>$_</li>} } @{ $s->{list} }) . qq{\n          </ul>};
    }
    if ($s->{tags}) {
      $inner .= qq{\n          <ul class="chips" aria-label="Key screens">\n} . join("\n", map { qq{            <li>$_</li>} } @{ $s->{tags} }) . qq{\n          </ul>};
    }
    $inner .= qq{\n          <p class="callout">$s->{callout}</p>} if $s->{callout};
    for my $im (@{ $s->{imgs} || [] }) {
      my $c = 'case-shot' . ($im->{cls} ? " $im->{cls}" : '');
      $inner .= qq{\n          <figure class="$c"><img src="../assets/images/$im->{src}" alt="$im->{alt}" width="$im->{w}" height="$im->{h}" loading="lazy"></figure>};
    }
    $sections .= <<"HTML";
        <section id="$id" class="case-section reveal" aria-labelledby="$id-title">
          <span class="label mono"><b>$sn</b> — $s->{label}</span>
          <h2 id="$id-title">$s->{h2}</h2>
$inner
        </section>
HTML
  }

  # Rich case study: body comes from an HTML partial, TOC from data.
  if ($d->{html_file}) {
    open my $hf, "<:utf8", "$Bin/$d->{html_file}" or die "$d->{html_file}: $!";
    local $/; $sections = <$hf>; close $hf;
    $toc = join "\n", map { sprintf qq{            <li><a href="#%s"><span class="n" aria-hidden="true">%02d</span>%s</a></li>}, $d->{toc}[$_][0], $_ + 1, $d->{toc}[$_][1] } 0..$#{ $d->{toc} };
  }

  my $facts = '';
  if ($d->{facts}) {
    $facts = qq{\n        <dl class="facts">\n} . join("\n", map { qq{          <div><dt class="mono">$_->[0]</dt><dd>$_->[1]</dd></div>} } @{ $d->{facts} }) . qq{\n        </dl>};
  }
  my $extlink = '';
  if ($d->{link} && length $d->{link}{href}) {
    $extlink = qq{\n        <a class="btn btn-ghost ext" href="$d->{link}{href}" target="_blank" rel="noopener noreferrer">$d->{link}{label} <svg aria-hidden="true"><use href="#i-arrow"/></svg><span class="sr-only"> (opens in a new tab)</span></a>};
  } elsif ($d->{link}) {
    # Link not available yet: keep the button with a blank href, to fill in later.
    $extlink = qq{\n        <a class="btn btn-ghost ext" href="">$d->{link}{label} <svg aria-hidden="true"><use href="#i-arrow"/></svg></a>};
  }

  my $thumb;
  if ($n->{poster}) {
    $thumb = qq{<span class="thumb" aria-hidden="true"><span>$n->{poster}</span></span>};
  } else {
    my $tc = $n->{fit} eq 'contain' ? 'thumb contain' : 'thumb';
    $thumb = qq{<span class="$tc" aria-hidden="true"><img src="../assets/images/$n->{img}" alt="" loading="lazy"></span>};
  }

  my $html = <<"HTML";
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>$d->{title} · Dany Jeshwar</title>
<meta name="description" content="$d->{dek}">
<meta property="og:title" content="$d->{title} · Dany Jeshwar">
<meta property="og:description" content="$d->{dek}">
<meta property="og:site_name" content="Dany Jeshwar">
<meta property="og:type" content="article">
<meta name="color-scheme" content="dark light">
<script>
  (function () {
    var t = null;
    try { t = localStorage.getItem("theme"); } catch (e) {}
    if (t !== "light" && t !== "dark") {
      t = window.matchMedia && matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
    }
    document.documentElement.setAttribute("data-theme", t);
  })();
</script>
<link rel="preload" href="../assets/fonts/unbounded-latin-600-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="../assets/css/site.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<div class="backdrop" aria-hidden="true"></div>
$sprite
$header
<main id="main" class="case wrap">
  <div class="case-grid">
    <aside class="case-side">
      <a class="back" href="../index.html#work"><svg aria-hidden="true"><use href="#i-arrow"/></svg>Back to projects</a>
      <nav class="toc" aria-label="On this page">
        <span class="mono">On this page</span>
        <ol>
$toc
        </ol>
      </nav>
    </aside>

    <article>
      <header class="case-head">
        <span class="overline mono">Project $num / $total · $d->{over}</span>
        <h1>$d->{title}</h1>
        <p class="dek">$d->{dek}</p>
        <ul class="chips" aria-label="Tags">
$chips
        </ul>$facts$extlink
      </header>

      $figure

$sections
      <nav aria-label="Next project">
        <a class="next" href="./$n->{slug}.html">
          <span>
            <span class="mono">Next project →</span>
            <strong>$n->{title}</strong>
            <span class="sub">$n->{sub}</span>
          </span>
          $thumb
        </a>
      </nav>
      <div class="case-foot">
        <a class="back" href="../index.html#work"><svg aria-hidden="true"><use href="#i-arrow"/></svg>Back to all projects</a>
      </div>
    </article>
  </div>
</main>

<footer>
  <div class="wrap">
    <div class="foot mono">
      <span>© <span id="year">2026</span> Dany Jeshwar</span>
      <a href="#main">Back to top ↑</a>
    </div>
  </div>
</footer>
<script src="../assets/js/site.js" defer></script>
</body>
</html>
HTML

  open my $fh, '>:utf8', "$out/$d->{slug}.html" or die "$d->{slug}: $!";
  print $fh $html;
  close $fh;
  print "wrote $d->{slug}.html\n";
}
