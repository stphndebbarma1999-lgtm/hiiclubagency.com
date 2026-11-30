export function TutorialViewer() {
  return (
    <dialog className="tut-viewer" id="tut-viewer" aria-label="Step photo">
      <button type="button" className="tut-viewer-close" aria-label="Close photo">&times;</button>
      <div className="tut-viewer-stage"><img alt="" /></div>
    </dialog>
  )
}
