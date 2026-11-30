// Copied from abhishekps-web/vajiram-ravi (team/staging 3f271cf): components/ui/dialog.jsx. Read-only copy, do not edit; re-copy with scripts/copy-team-parts.py --staging.
// @ts-nocheck
import Button from '@/team-staging/components/ui/button';

export default function Dialog({ id, className = 'dlg', titleId, title, closeId, list: List = 'ul', listClass, listId, children }) {
  return (
    <dialog className={className} id={id} aria-labelledby={titleId}>
      <div className="dlg__head">
        <h3 id={titleId}>{title}</h3>
        <Button variant="outline" size="sm" className="dlg__x" id={closeId} iconOnly iconStart="close" label="Close" />
      </div>
      <List className={listClass} id={listId}>{children}</List>
    </dialog>
  );
}
