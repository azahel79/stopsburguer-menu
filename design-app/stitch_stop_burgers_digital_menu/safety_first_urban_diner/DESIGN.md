---
name: Safety First Urban Diner
colors:
  surface: '#151311'
  surface-dim: '#151311'
  surface-bright: '#3c3936'
  surface-container-lowest: '#100e0c'
  surface-container-low: '#1d1b19'
  surface-container: '#211f1d'
  surface-container-high: '#2c2927'
  surface-container-highest: '#373432'
  on-surface: '#e8e1dd'
  on-surface-variant: '#d3c5ac'
  inverse-surface: '#e8e1dd'
  inverse-on-surface: '#33302d'
  outline: '#9c8f79'
  outline-variant: '#4f4633'
  surface-tint: '#f9bd21'
  primary: '#ffc94f'
  on-primary: '#402d00'
  primary-container: '#e6ac00'
  on-primary-container: '#5c4300'
  inverse-primary: '#795900'
  secondary: '#ffb689'
  on-secondary: '#512300'
  secondary-container: '#a74f00'
  on-secondary-container: '#ffe3d3'
  tertiary: '#ffc2bb'
  on-tertiary: '#690005'
  tertiary-container: '#ff9a8f'
  on-tertiary-container: '#93000a'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffdfa0'
  primary-fixed-dim: '#f9bd21'
  on-primary-fixed: '#261a00'
  on-primary-fixed-variant: '#5c4300'
  secondary-fixed: '#ffdbc8'
  secondary-fixed-dim: '#ffb689'
  on-secondary-fixed: '#311300'
  on-secondary-fixed-variant: '#743500'
  tertiary-fixed: '#ffdad6'
  tertiary-fixed-dim: '#ffb4ab'
  on-tertiary-fixed: '#410002'
  on-tertiary-fixed-variant: '#93000a'
  background: '#151311'
  on-background: '#e8e1dd'
  surface-variant: '#373432'
typography:
  headline-xl:
    fontFamily: Anton
    fontSize: 64px
    fontWeight: '400'
    lineHeight: '1.1'
    letterSpacing: 0.02em
  headline-lg:
    fontFamily: Anton
    fontSize: 40px
    fontWeight: '400'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Anton
    fontSize: 32px
    fontWeight: '400'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Anton
    fontSize: 24px
    fontWeight: '400'
    lineHeight: '1.2'
  body-lg:
    fontFamily: Oswald
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.5'
  body-md:
    fontFamily: Oswald
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.4'
  label-xl:
    fontFamily: Anton
    fontSize: 28px
    fontWeight: '400'
    lineHeight: '1'
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  gutter: 16px
  margin-mobile: 16px
  margin-desktop: 48px
  hazard-stripe-width: 32px
---

## Brand & Style

The visual identity of the design system is rooted in the industrial, high-alert environment of urban construction zones and highway regulatory signage. It is designed to evoke a sense of urgency, utility, and raw "gritty" energy, mirroring the fast-paced nature of a high-volume street-food establishment. 

The aesthetic is **Urban Brutalist** mixed with **Tactile Signage**. It prioritizes high-contrast legibility and structural rigidity. The user experience should feel like navigating a well-marked city thoroughfare—clear, authoritative, and unmistakable. Visual interest is generated through environmental textures like brushed metal, screw-head accents, and weathered "hazard" striping rather than traditional digital softness.

**Key Brand Pillars:**
- **Regulatory Authority:** Using the visual language of the law (stop signs, caution triangles) to command attention toward menu items.
- **Gritty Utility:** Emphasizing "work-site" textures and hard edges over polished gradients.
- **High-Impact Contrast:** Utilizing a restricted, vibrant palette to ensure prices and calls-to-action are impossible to ignore.

## Colors

The palette is derived directly from industrial safety standards. 

- **Base (#141210):** A near-black charcoal used for the "pavement" or background of the UI, providing a deep foundation for high-visibility accents.
- **Safety Yellow (#E6AC00):** The primary functional color. Used for headings, primary buttons, and critical iconography. It signifies "Information & Caution."
- **Burnt Orange (#B85C10):** Used for secondary actions and categorization, echoing rusted metal or temporary road barriers.
- **Alert Red (#C41E1E):** Reserved exclusively for prices, "Hot" indicators, and urgent promos. It functions as the "Stop" signal.
- **Cream Text (#F5F5DC):** A softer alternative to pure white that feels like aged stencil paint on asphalt, ensuring readability without harsh digital glare.

## Typography

Typography follows a "Signage First" hierarchy. 

**Headline Style (Anton):** Massive, impactful, and condensed. Used for category headers and product names. All headlines should be treated as physical signs—often uppercase and occasionally placed on a yellow background block with black text to mimic caution tape.

**Body Style (Oswald):** A condensed sans-serif that maintains readability while fitting long ingredient lists into tight "technical specification" layouts.

**Technical Accents (JetBrains Mono):** Used for micro-copy, nutritional labels, or "ID numbers" to reinforce the industrial, data-driven construction aesthetic.

**Hierarchy Note:** Prices must always be the most prominent secondary element, using `label-xl` in Red to ensure the "cost of entry" is clear.

## Layout & Spacing

The design system utilizes a **Fixed Grid** model that feels like a structural blueprint. 

- **Grid:** A 12-column layout for desktop and a 4-column layout for mobile. 
- **Gutters:** Tight 16px gutters to reinforce the dense, urban feel.
- **Visual Rhythm:** Spacing is strictly mathematical, based on a 4px base unit. 
- **Hazard Zones:** Large structural sections (header, footer, or specific promotional "zones") are bookended by 32px-wide hazard stripes (diagonal 45-degree yellow/black lines).
- **Reflow:** On mobile, complex side-by-side menu items stack into a single column of "Signage Cards," prioritizing large imagery and price badges.

## Elevation & Depth

Depth is not achieved through soft shadows, but through **Material Layering** and **Hard Outlines**.

- **Bolted Layers:** Elements should look like they are bolted onto the background. This is achieved by placing a 1px solid border (#000000) around elements, with "screw head" icons in the four corners of primary containers.
- **Metal Textures:** Use subtle brushed-metal or diamond-plate overlays on container backgrounds to create a tactile, non-digital surface feel.
- **Hard Shadows:** If depth is required for buttons, use a 4px offset hard shadow (no blur) in #000000 to mimic a thick metal plate lifted off a surface.
- **Backdrop Blurs:** Not used. Transparency should be avoided to maintain the "solid" feel of industrial materials.

## Shapes

The shape language is predominantly **geometric and rigid**.

- **Primary Containers:** Use "Soft" (0.25rem) roundedness to mimic the slightly eased edges of stamped metal signs. 
- **Signage Icons:** Category icons must be enclosed in specific regulatory shapes:
    - **Circles:** For general food categories (e.g., Combos).
    - **Diamonds/Squares:** For warning-level items (e.g., Extra Spicy).
    - **Octagons:** For brand-level "Stop" callouts.
- **Price Badges:** Sharp-edged or roughly "torn" rectangular shapes to look like high-visibility stickers.

## Components

**Buttons:**
Primary buttons are solid Safety Yellow with black Anton text. They use a "3D Pressed" effect where the hard shadow disappears on click, simulating a physical industrial switch.

**Chips/Tags:**
Used for dietary restrictions (e.g., "VEGAN", "HOT"). These should look like stamped metal dymo-labels or small caution tags with a 1px black border.

**Input Fields:**
Styled like technical forms. Dark backgrounds with a thick bottom-border only (Safety Yellow). Focus state adds a 1px solid yellow frame around the entire input.

**Cards (The "Signage" Card):**
The core menu component. A dark-grey container with a prominent Anton title. The price is always in a red "Stop" octagon or circle in the top right corner. The bottom edge often features a thin hazard-stripe border.

**Checkboxes & Radios:**
Customized to look like heavy-duty toggle switches or metallic rivets when selected.

**Price Badges:**
High-contrast Alert Red backgrounds with Cream or Yellow text. These must be the highest point of visual contrast in any list item.