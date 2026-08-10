import seekJobs from 'braid-design-system/themes/seekJobs';

/**
 * seekJobs typography expects Seek Sans. BraidProvider does not inject web fonts
 * (see Playroom FrameComponent); loading this aligns prototypes with SEEK surfaces.
 */
export function SeekSansLinks() {
  return (
    <div
      dangerouslySetInnerHTML={{
        __html: seekJobs.webFonts.map((w) => w.linkTag).join(''),
      }}
    />
  );
}
