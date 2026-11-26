# Dayflow Dashboard — Design Implementation Plan

Based on `@DESIGN.md` (Minimal Editorial, sidebar edition).

---

## Current State vs DESIGN.md Compliance

| Aspect | Current | DESIGN.md Requirement | Action Needed |
|--------|---------|----------------------|----------------|
| Color tokens | Teal/amber/coral multi-hue | Single ink-blue accent `#2A3F73` (light), `#9DB4F0` (dark) | Rewrite CSS variables |
| Fonts | Geist (sans-only) | Newsreader serif + Inter sans | Add @font-face declarations |
| Layout | Card-based with shadows | Hairline rules, no cards/shadows | Refactor DaylineLedger component |
| Sidebar | Next.js sidebar UI library | Custom 264px fixed left column | Build custom sidebar component |
| Top bar | Separate header component | 64px tall, integrated with content | Restructure layout |
| Border radius | Rounded (0.75rem) | 0 on sections; 8px on nav/search/buttons | Update all border-radius values |
| Accent colors | Multiple semantics | One accent + amber/green for status only | Consolidate to semantic tokens |

---

## Implementation Sequence

### Phase 1: CSS Foundation (globals.css)

```css
/* Light theme tokens */
:root {
  --bg: #FAF7F2;           /* cream */
  --surface-hover: #F4EFE6;
  --surface-tint: #EFE8DA;
  --ink: #1E1A16;          /* near-black */
  --muted: #6B6358;
  --rule: #E4DDD1;         /* hairline */
  --rule-strong: #1E1A16;
  --track: #D9D1C3;
  --accent: #2A3F73;       /* ink-blue */
  --warn-text: #8F4F12;    /* amber-dark for Late/Draft */
  --warn-fill: #B5651D;
  --ok-text: #2F6B4F;      /* green-dark */
  --ok-fill: #2F6B4F;
  --away-text: #6B6358;
  --away-fill: #8A8174;
  --avatar-line: #CFC6B6;
  --on-ink: #FAF7F2;       /* cream on ink */
  --display-weight: 500;
}

/* Dark theme tokens */
[data-theme="dark"] {
  --bg: #14110E;           /* warm near-black */
  --surface-hover: #1C1814;
  --surface-tint: #26211B;
  --ink: #F3EEE6;          /* cream */
  --muted: #A89F92;
  --rule: #2E2822;
  --rule-strong: #F3EEE6;
  --track: #3A332B;
  --accent: #9DB4F0;       /* lightened ink-blue */
  --warn-text: #E8A55F;
  --warn-fill: #D98A3D;
  --ok-text: #7CCBA0;
  --ok-fill: #7CCBA0;
  --away-text: #A89F92;
  --away-fill: #7A7166;
  --avatar-line: #3D362D;
  --on-ink: #14110E;
  --display-weight: 400;
}

/* Typography */
body { font-family: var(--font-inter), Inter, system-ui, sans-serif; }
.display-text { font-family: var(--font-newsreader), Georgia, serif; }
.font-mono-numeral { font-family: var(--font-newsreader), Georgia, serif; }

/* Tabular nums for all numbers */
.tabular-nums { font-variant-numeric: tabular-nums; }

/* Border radius */
.round-section { border-radius: 0; }
.round-nav { border-radius: 8px; }
.round-pill { border-radius: 999px; }
.round-avatar { border-radius: 50%; }
```

### Phase 2: Font Setup

Add to `layout.tsx`:

```tsx
import localFont from "next/font/google";

const newsreader = localFont({
  src: [
    { path: "/fonts/Newsreader-Bold.woff2", weight: "600", style: "normal" },
    { path: "/fonts/Newsreader-SemiBold.woff2", weight: "500", style: "normal" },
    { path: "/fonts/Newsreader-Regular.woff2", weight: "400", style: "normal" },
  ],
  display: "fallback",
});

const inter = localFont({
  subsets: ["latin"],
  variable: "--font-inter",
});
```

Create fonts directory with placeholder URLs (user will provide real font files).

### Phase 3: Sidebar Component (app-sidebar.tsx)

Custom implementation per DESIGN.md §7.1:

```tsx
<div className="w-[264px] h-screen flex flex-col border-r border--rule">
  {/* Header */}
  <div className="py-4">
    <h1 className="text-26px font-600 font-newsreader leading-tight" style={{ fontWeight: 600, fontSize: "26px" }}>
      Dayflow
    </h1>
    <p className="mt-1 text-[11px] font-600 uppercase tracking-[0.16em]" 
       style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.16em" }}>
      People operations
    </p>
  </div>

  {/* Nav groups */}
  <div className="flex-1 overflow-y-auto px-3 py-2">
    {["Today", "My workday", "Company"].map(group => (
      <div key={group} className="mb-6">
        <div className="text-[--muted] pl-3 pb-2 font-[--muted]" 
             style={{ fontSize: "11px", fontWeight: 600, color: "var(--muted)" }}>
          {group}
        </div>
        {items.map(item => (
          <NavItem {...item} />
        ))}
      </div>
    ))}
  </div>

  {/* Footer */}
  <div className="border-t border--rule p-3" style={{ borderTop: `1px solid var(--rule)` }}>
    <Link href="/people/profile">
      <div className="flex items-center gap-2.5 cursor-pointer">
        <Avatar src={...} fallback={...} size="40px" />
        <div>
          <p className="text-[14px] font-600 leading-tight" style={{ fontSize: "14px", fontWeight: 600 }}>
            {userName}
          </p>
          <p className="text-[12px] text--muted" style={{ fontSize: "12px", color: "var(--muted)" }}>
            {userRole}
          </p>
        </div>
      </div>
    </Link>
  </div>
</div>

// NavItem component with states
function NavItem({ item, isActive }) {
  const Icon = item.icon;
  const hasChildren = !!item.items;
  
  return (
    <div className={`group relative ${isActive ? 'active' : ''}`} 
         style={{ height: "44px", paddingInline: "12px" }}>
      {hasChildren ? (
        <button 
          onClick={() => toggleSubmenu()}
          className={`w-full flex items-center gap-2.5 text-left ${isActive ? 'active-item' : ''}`}
          style={{ height: "44px", borderRadius: "8px" }}
        >
          <Icon size={20} className={isActive ? "text--accent" : "text--muted"} 
                style={{ width: "20px", height: "20px", color: isActive ? "var(--accent)" : "var(--muted)" }} />
          <span className="font-500 text--ink" style={{ fontWeight: 500, color: "var(--ink)" }}>
            {item.title}
          </span>
          <ChevronRightIcon 
            size={12} 
            className={`ml-auto transition-transform ${isActive ? 'rotate-90' : ''}`}
            style={{ width: "12px", height: "12px", transform: isActive ? "rotate(90deg)" : "none" }}
          />
        </button>
      ) : (
        <Link href={item.url} className={`group/item ${isActive ? 'active-item' : ''}`}>
          <div className="flex items-center gap-2.5 rounded-nav px-2 -ml-2" 
               style={{ height: "44px", borderRadius: "8px", paddingInline: "12px" }}>
            <Icon size={20} className={isActive ? "text--accent" : "text--muted"} 
                  style={{ width: "20px", height: "20px", color: isActive ? "var(--accent)" : "var(--muted)" }} />
            <span className={`font-500 ${isActive ? 'active-text' : ''}`} 
                  style={{ fontWeight: 500, color: isActive ? "var(--ink)" : "var(--muted)", transition: "all 120ms ease" }}>
              {item.title}
            </span>
          </div>
        </Link>
      )}
      
      {/* Hover state */}
      <div className="absolute inset-0 rounded-nav opacity-0 group-hover:opacity-100 transition-opacity" 
           style={{ background: "var(--surface-hover)", borderRadius: "8px", zIndex: 10 }} />
    </div>
  );
}
```

### Phase 4: Top Bar (site-header.tsx)

```tsx
<header className="h-64 flex items-center justify-between px-6" 
        style={{ height: "64px", paddingInline: "24px" }}>
  {/* Left */}
  <div className="flex items-center gap-4">
    <SidebarTrigger />
    {showBreadcrumbs && (
      <>
        <Separator orientation="vertical" style={{ width: "1px", borderRight: `1px solid var(--rule)` }} />
        <Breadcrumb navigation={...} />
      </>
    )}
  </div>

  {/* Center - Search */}
  <div className="hidden md:flex items-center w-full max-w-md mx-4">
    <div className="relative" style={{ height: "44px" }}>
      <SearchIcon size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text--muted" 
                  style={{ width: "16px", height: "16px", color: "var(--muted)" }} />
      <input type="text" placeholder="Search pages, employees, actions…"
             className="w-full h-full px-9.5 py-0 text-xs bg-transparent border-b outline-none transition-colors"
             style={{ paddingInlineStart: "31.5px", paddingBlock: "0", fontSize: "14px", fontWeight: 600, borderBottom: `1px solid var(--ink)` }} />
    </div>
    <kbd className="ml-2 text-[12px] hidden lg:block" style={{ fontSize: "12px" }}>⌘K</kbd>
  </div>

  {/* Right */}
  <div className="flex items-center gap-1.5">
    {/* Theme toggle */}
    <ThemeToggle aria-label="Toggle theme" />
    
    {/* Notifications */}
    {showNotifications && (
      <NotificationBell aria-label="Notifications" unreadCount={...} />
    )}
    
    {/* Clock/Status chip (when shifted out of view) */}
    {showClockChip && (
      <div className="hidden lg:flex items-center text-xs font-600 bg--surface-hover px-2.5 py-1 rounded-pill" 
           style={{ fontSize: "12px", fontWeight: 600, paddingInline: "8px", borderRadius: "999px", background: "var(--surface-hover)" }}>
        <span className="text--muted" style={{ color: "var(--muted)" }}>In:</span>
        <span className="font-mono tabular-nums text--ink" 
              style={{ fontFamily: "var(--font-newsreader)", fontWeight: 400, color: "var(--ink)" }}>
          {userTime}
        </span>
      </div>
    )}
    
    {/* Theme toggle */}
    <ModeToggle />
    
    {/* User avatar */}
    <UserDropdown user={...} />
  </div>
</header>
```

### Phase 5: Dashboard Main Layout

Restructure `page.tsx` to implement the desktop layout spec:

```tsx
<div className="flex h-screen overflow-hidden">
  {/* Left Sidebar */}
  <Sidebar app="Dayflow" role={userRole} />
  
  {/* Main container */}
  <div className="flex flex-col h-full" 
       style={{ width: "calc(100% - 264px)" }}>
    
    {/* Top bar */}
    <TopBar showBreadcrumbs={true} showSearch={true} />
    
    {/* Content area */}
    <main className="flex-1 overflow-auto"
           style={{ maxWidth: "1080px", width: "100%", paddingBlockStart: "48px", paddingBlockEnd: "80px" }}>
      {/* Greeting */}
      <Greeting date={todayDate} role={userRole} name={userName} />
      
      {/* Shift overview (main focus) */}
      <ShiftOverview workedHours={...} shiftStatus={...} userTime={...} />
      
      {/* Two-column: Main + Rail */}
      <div className="flex gap-64 pt-24">
        {/* Main (flex: 2) */}
        <div className="flex-2 min-width-560 flex-col gap-64" 
             style={{ flex: "2 1 560px", minWidth: "0", paddingBlockStart: "24px" }}>
          
          {/* Today's Shift (full width) */}
          <TodayShift timeline={...} stats={...} clockedOut={...} />
          
          {/* Attendance pulse */}
          <AttendancePulse percent={attendancePct} employees={...} />
          
          {/* Leave balances */}
          <LeaveBalances paid={...} sick={...} casual={...} />
          
          {/* Recent activity (full width) */}
          <RecentActivity items={...} />
        </div>
        
        {/* Rail (flex: 1) */}
        <div className="flex-1 min-width-300 flex-col gap-64" 
             style={{ flex: "1 1 300px", minWidth: "0", paddingBlockStart: "24px" }}>
          
          {/* Needs attention */}
          {hasSidebar && (
            <>
              <NeedsAttention count={openCount} items={[...]}/>
              
              <PayrollSummary period={...} total={...} ledger=[...] />
            </>
          )}
        </div>
      </div>
    </main>
  </div>
</div>
```

### Phase 6: Component Rewrites

#### ShiftOverview Card (Primary Focal Point)

DESIGN.md §7.4 specifies:
- Top rule `--rule-strong` (1px, black/cream)
- Display XL for hours worked (clamp(56px, 8vw, 96px), serif, tracking −0.04em)
- Eyebrow status right: "On the clock · in at 09:05 AM" (11px, uppercase, +0.14em tracking)
- Numeral XL for hours worked
- Primary Clock out button (pill, 52px tall, full fill)

```tsx
<div className="relative rounded-section p-6" 
     style={{ borderRadius: "0", borderTop: `1px solid var(--rule-strong)` }}>
  
  {/* Header */}
  <div className="flex items-center justify-between mb-6">
    <h2 className="text-28px font-500 leading-1.1" 
        style={{ fontFamily: "var(--font-newsreader)", fontSize: "28px", fontWeight: 500, lineHeight: 1.1 }}>
      Today's shift
    </h2>
    <div className="text-[11px] font-600 uppercase tracking-[0.14em]" 
         style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.14em" }}>
      On the clock · in at {clockInTime}
    </div>
  </div>
  
  {/* Hours worked (NUMERAL XL - visual hero) */}
  <div className="flex items-baseline gap-3 mb-6">
    <span className="text-[clamp(56px,8vw,96px)] font-400 leading-0.95 tracking-[-0.04em]" 
          style={{ fontFamily: "var(--font-newsreader)", fontSize: "clamp(56px,8vw,96px)", fontWeight: 400, lineHeight: 0.95, letterSpacing: "-0.04em" }}>
      {workedHours}
    </span>
    <span className="text-xs text--muted" 
        style={{ fontSize: "13px", color: "var(--muted)" }}>worked so far today</span>
  </div>
  
  {/* Actions - Primary button aligned to right */}
  <div className="flex items-center self-end">
    <button className="min-h-52 w-fit px-6 py-3 rounded-pill font-600 bg--ink text--on-ink" 
            style={{ borderRadius: "999px", height: "52px", fontWeight: 600, background: "var(--ink)", color: "var(--on-ink)" }}>
      {clockedOut ? "Clock in" : "Clock out"}
    </button>
  </div>
  
  {/* Timeline */}
  <div className="mt-8">
    {/* Horizontal timeline */}
    <div className="relative">
      {/* Track line */}
      <div className="h-2 rounded-section" 
           style={{ height: "2px", background: `1.5px solid var(--track)`, borderRadius: "999px" }}>
        {/* Worked portion */}
        <div className="absolute top-0 h-full rounded-r-section transition-all" 
             style={{ left: 0, right: `${remainingPercent}%`, background: `4px solid var(--accent)` }}>
        </div>
      </div>
      
      {/* Timeline markers */}
      <div className="relative pt-14 flex justify-between gap-8">
        {/* Clock in - filled dot */}
        <div className="flex flex-col items-center gap-1.5">
          <div className="size-2 rounded-full" 
               style={{ width: "6px", height: "6px", background: `var(--ok-fill)` }} />
          <span className="text-[13px] font-400-600" 
                style={{ fontSize: "13px", fontWeight: "500-600" }}>Clock in</span>
        </div>
        
        {/* Lunch - warn tick */}
        <div className="flex flex-col items-center gap-1.5">
          <div className="w-2 h-2 bg--warn-fill rounded-section" 
               style={{ width: "2px", height: "2px", background: `var(--warn-fill)` }} />
          <span className="text-[13px] font-400 text--warn-text" 
                style={{ fontSize: "13px", fontWeight: 400, color: "var(--warn-text)" }}>Lunch</span>
        </div>
        
        {/* Shift end - hollow dot */}
        <div className="flex flex-col items-center gap-1.5">
          <div className="size-2 rounded-full border-2" 
               style={{ width: "6px", height: "6px", borderRadius: "50%", 
                        borderTop: `2px solid transparent`, borderRight: `2px solid transparent`, borderBottom: `2px solid var(--track)`, borderLeft: `2px solid var(--track)` }} />
          <span className="text-[13px] font-400-600 text--muted" 
                style={{ fontSize: "13px", fontWeight: "500-600", color: "var(--muted)" }}>Shift end</span>
        </div>
      </div>
    </div>
  </div>
  
  {/* Stat row - three columns */}
  <div className="mt-8 grid grid-cols-3 gap-x-2">
    {stats.map((stat, i) => (
      <div key={i} className="flex flex-col items-center justify-center py-4 border-y" 
           style={{ borderTop: `1px solid var(--rule)`, borderBottom: `1px solid var(--rule)` }}>
        <span className="text-[11px] font-600 uppercase tracking-norm" 
              style={{ fontSize: "11px", fontWeight: 600 }}>{stat.label}</span>
        <span className="mt-1.5 text-[32px] font-400-500 leading-1.2 tabular-nums" 
              style={{ fontFamily: "var(--font-newsreader)", fontSize: "32px", fontWeight: "400-500", lineHeight: 1.2, ...stat.fontStyle }}>
          {stat.value}
        </span>
      </div>
    ))}
  </div>
</div>
```

#### AttendancePulse (DESIGN.md §7.5)

```tsx
<div className="relative rounded-section p-6" 
     style={{ borderRadius: "0", padding: "28px 24px" }}>
  
  {/* Header */}
  <div className="flex items-baseline justify-between mb-6">
    <h2 className="text-28px font-500 leading-1.1" 
        style={{ fontFamily: "var(--font-newsreader)", fontSize: "28px", fontWeight: 500, lineHeight: 1.1 }}>
      Attendance pulse
    </h2>
    
    {/* Segmented bar */}
    <div className="flex items-center gap-2">
      <div className="flex h-6 rounded-section" 
           style={{ height: "6px", borderRadius: "999px", background: `var(--ok-fill) ${presentPct}, var(--warn-fill) ${latePct}, var(--away-fill) ${awayPct}` }}>
      </div>
    </div>
  </div>
  
  {/* Large numeral + caption */}
  <div className="flex items-baseline gap-3 mb-4">
    <span className="text-[56-64px] font-400-500 leading-1 tabular-nums" 
          style={{ fontFamily: "var(--font-newsreader)", fontSize: "clamp(56px,64px)", fontWeight: 500, lineHeight: 1, ...numStyle }}>
      {attendancePct}%
    </span>
    <span className="text-[13px] font-400-600 text--muted" 
          style={{ fontSize: "13px", color: "var(--muted)" }}>on duty</span>
  </div>
  
  {/* Legend */}
  <p className="text-[13px] font-400-600" 
        style={{ fontSize: "13px", fontWeight: "500-600" }}>
    {presentCount} present · {lateCount} late · {awayCount} away
  </p>
  
  {/* Divider */}
  <Separator margin="mt-8 mb-4" 
               style={{ borderTop: `1px solid var(--rule)` }} />
  
  {/* Employee rows */}
  <div className="space-y-3">
    {employees.map((emp) => (
      <div key={emp.id} className="flex items-center gap-3 py-2.5" 
           style={{ paddingBlock: "8px" }}>
        {/* Avatar */}
        <div className="flex h-[36px] w-[36px] items-center justify-center rounded-avatar text-xs font-semibold" 
             style={{ width: "36px", height: "36px", borderRadius: "50%", background: `var(--surface-tint)`, color: "var(--ink)" }}>
          {emp.initials}
        </div>
        
        {/* Name */}
        <span className="text-[16px] font-500" 
              style={{ fontSize: "16px", fontWeight: 500 }}>{emp.name}</span>
        
        {/* Status with dot + label */}
        <div className="flex items-center ml-auto gap-1.5">
          <div className="size-2 rounded-full" 
               style={{ width: "6px", height: "6px", borderRadius: "50%", background: getStatusColor(emp.status) }}>
          </div>
          <span className="text-[13px] font-400-600" 
                style={{ fontSize: "13px", fontWeight: "500-600" }}>{getStatusLabel(emp.status)}</span>
        </div>
      </div>
    ))}
  </div>
  
  {/* Link */}
  <Link href="/attendance" className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-600 text--accent hover:text--accent-hover underline-offset-4 hover:underline transition-colors" 
        style={{ fontSize: "14px", fontWeight: 600, color: "var(--accent)" }}>
    View attendance →
  </Link>
</div>
```

---

## Next Steps

1. ✅ Read DESIGN.md (done)
2. ⏳ Rewrite globals.css with exact tokens from DESIGN.md
3. ⏳ Set up Newsreader/Inter fonts in layout.tsx
4. ⏳ Completely rewrite app-sidebar.tsx (custom implementation)
5. ⏳ Refactor dashboard page structure (remove cards, implement main/rail layout)
6. ⏳ Rewrite ShiftOverview component with serif numerals, hairline rules
7. ⏳ Rewrite AttendancePulse with exact specs
8. ⏳ Rewrite LeaveBalances section
9. ⏳ Test responsive behavior at all breakpoints
10. ⏳ Verify accessibility compliance

---
