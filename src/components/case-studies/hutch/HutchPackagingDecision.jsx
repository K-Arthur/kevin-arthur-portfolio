'use client';

import DecisionStory from '@/components/case-studies/DecisionStory';

export default function HutchPackagingDecision() {
  return (
    <DecisionStory
      title="Carry the engine as an untouched archive"
      constraint="Hutch checks the engine's size and SHA-256 hash against pinned values and refuses anything that does not match. The AppImage builder rewrites every program file it bundles."
      options={[
        'Bundle the engine as a loose program file inside the AppImage',
        "Carry ZeroClaw's own release archive, copied byte for byte, which the packagers leave untouched",
      ]}
      choice="The installers now carry ZeroClaw's own release archive. On first launch the desktop app finds that archive and passes it to the background service."
      why="The AppImage builder changed the engine's size when it patched library paths. The pin no longer matched, and Hutch refused to run it. The check was doing its job; the packaging step was the problem."
      tradeoff="First launch has to check the archive, unpack only the engine into a fresh folder, and check the engine's size and hash again before it can start."
      lesson="A pin that refuses a mismatch is only useful if packaging leaves the pinned bytes alone."
    />
  );
}
