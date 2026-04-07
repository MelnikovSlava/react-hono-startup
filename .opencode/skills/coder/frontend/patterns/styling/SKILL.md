---
name: coder-patterns-styling
description: Brimo styling patterns: Tailwind CSS with clsx, custom color palette, typography classes, and utility classes.
---

<when_to_use>
  <trigger>Applying styles to components</trigger>
  <trigger>Using Tailwind CSS classes in Brimo</trigger>
  <trigger>Choosing colors, typography, or spacing</trigger>
  <trigger>Reviewing className usage for correct patterns</trigger>
</when_to_use>

<core_principles>

  <principle priority="P0">
    Always use `clsx` for className — never apply classes as raw strings:
    ```tsx
    // Correct
    <div className={clsx(
      "flex h-full w-full flex-col",
      "bg-br-bg-main",
      "px-4 py-2"
    )}>

    // Wrong — classes without clsx
    <div className="flex h-full w-full flex-col">
    ```
  </principle>

  <principle priority="P0">
    Brimo custom color palette (Tailwind):
    ```
    br-bg-main: #F8F8F9        — main background
    br-sec: #2B2D33             — secondary text
    br-blue-700: #18A0FB        — primary blue
    br-blue-100: #E8F6FF        — light blue
    br-main-700: #E44F1F        — brand orange/red
    br-main-200: #FDEEE9        — light brand
    br-black-700: #071131       — dark text
    br-black-100: #FFFFFF       — white
    br-ok: #19B28D              — success green
    ```
  </principle>

  <principle priority="P1">
    Typography classes (custom, not Tailwind defaults):
    ```
    text-H-xl      — 32px / 36px / bold      (page headings)
    text-H-l       — 24px / 36px / bold      (section headings)
    text-H-m       — 18px / 26px / bold      (subsection headings)
    text-N-16-med  — 16px / 20px / medium    (body text)
    text-N-14-med  — 14px / 18px / medium    (secondary text)
    text-N-12-med  — 12px / 14.4px / medium  (small text, captions)
    ```
  </principle>

  <principle priority="P1">
    Utility classes (defined in global CSS):
    ```css
    .f-col        — flex flex-col
    .flex-center  — flex items-center justify-center
    .b-link       — text-br-blue-700 cursor-pointer
    .t-cell       — px-3 py-2 min-h-[40px] flex items-center (table cell)
    ```
  </principle>

</core_principles>

<do_not>
  <item importance="critical">Do not use className without clsx — always wrap in `clsx()`</item>
  <item importance="critical">Do not use inline styles (`style={{ }}`) — use Tailwind classes</item>
  <item importance="critical">Do not use template strings for className — use `clsx` conditionals instead of backtick interpolation</item>
  <item importance="high">Do not use raw hex colors — use Brimo palette tokens (br-bg-main, br-blue-700, etc.)</item>
</do_not>
