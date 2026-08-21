/**
 * The bottom two "bolt" dots for any element with the `screws-container`
 * class (globals.css supplies the top two via ::before/::after).
 */
export function ScrewCorners() {
  return (
    <>
      <div className="screw-bottom-left" />
      <div className="screw-bottom-right" />
    </>
  );
}
