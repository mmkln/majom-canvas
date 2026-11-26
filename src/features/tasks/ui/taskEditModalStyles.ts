const STYLE_ID = 'task-edit-modal-styles';

const TASK_EDIT_MODAL_STYLES = `
.task-edit-modal-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding-bottom: 4px;
}

.task-edit-modal-header-actions {
  position: absolute;
  right: 12px;
  top: 12px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.task-edit-modal-header-button {
  height: 36px;
  width: 36px;
}

.task-edit-modal-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.task-edit-modal-input,
.task-edit-modal-textarea {
  width: 100%;
  border: 1px solid var(--border-default);
  border-radius: 10px;
  background: var(--surface-base);
  color: var(--text-primary);
  font: inherit;
  font-size: 16px;
  line-height: 1.45;
  outline: none;
  transition: border-color 140ms ease, box-shadow 140ms ease;
}

.task-edit-modal-input {
  min-height: 42px;
  padding: 9px 12px;
}

.task-edit-modal-textarea {
  min-height: 110px;
  max-height: 260px;
  padding: 10px 12px;
  resize: vertical;
}

.task-edit-modal-input:focus,
.task-edit-modal-textarea:focus {
  border-color: var(--border-strong);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--text-muted) 22%, transparent);
}

.task-edit-modal-input:disabled,
.task-edit-modal-textarea:disabled {
  background: var(--surface-hover);
  color: var(--text-muted);
  cursor: not-allowed;
}

.task-edit-modal-message {
  border-radius: 10px;
  background: var(--status-danger-subtle);
  color: var(--status-danger-foreground);
  font-size: 13px;
  font-weight: 600;
  line-height: 1.45;
  padding: 10px 12px;
}

.task-edit-modal-relation-control {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 8px;
  align-items: center;
}

.task-edit-modal-relation-clear {
  height: 42px;
  width: 42px;
}

@media (min-width: 768px) {
  .task-edit-modal-input,
  .task-edit-modal-textarea {
    font-size: 14px;
  }
}

@media (max-width: 640px) {
  .task-edit-modal-grid {
    grid-template-columns: 1fr;
  }
}
`;

export function ensureTaskEditModalStyles(): void {
  if (document.getElementById(STYLE_ID)) return;
  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = TASK_EDIT_MODAL_STYLES;
  document.head.appendChild(style);
}
