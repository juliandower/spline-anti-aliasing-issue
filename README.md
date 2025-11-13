# Spline Anti-Aliasing Flickering Issue - Reproduction Example

## Issue Description
After the Spline animation completes and becomes stationary, there's a noticeable flickering/anti-aliasing glitch on the edges of the card. The issue:
- **Not noticeable during animation** - only appears once animation stops
- **Appears as edge flickering** - particularly around the card boundaries
- **Consistent behavior** - happens reliably after animation completes

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Copy your `scene.splinecode` file to `public/spline/referral-animation/scene.splinecode`

3. Run the development server:
```bash
npm run dev
```

4. Open http://localhost:3000 in your browser

## What to Look For

1. **During animation**: The animation should play smoothly without flickering
2. **After animation completes**: Watch the edges of the card - you should see flickering/anti-aliasing artifacts
3. **On mobile**: Click the card to trigger the animation, then observe the flickering after it completes

## Technical Details

- **Spline Integration**: Using `@splinetool/react-spline` v4.1.0
- **Runtime**: `@splinetool/runtime` v1.10.91
- **Positioning**: Absolute positioning with CSS `transform: translateX(-50%)` for centering
- **Animation Control**: Using `setVariable('bool', true/false)` to control playback
- **Variables**: 
  - `bool` - controls animation playback (true = play, false = stop)
  - `vvalue` - text value set to '50€'

## CSS Context

The Spline container uses:
- `position: absolute` with `transform: translateX(-50%)` for centering
- `will-change: transform` (attempted fix, didn't resolve issue)
- `z-index: 4` to layer above card content
- Responsive sizing with `max-width: 400px` and `height: 200px`

## Questions for Spline Team

1. Is there an event/callback when animation completes?
2. Can we pause/stop the renderer when animation is complete?
3. Are there known issues with continuous rendering causing anti-aliasing flicker?
4. Can we set render quality or anti-aliasing settings?
5. Would exporting a final frame as PNG/SVG be feasible as a workaround?

