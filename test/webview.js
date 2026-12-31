export const getCurrentWebview = () => ({ async onDragDropEvent(f) { window.__drop = (p) => f({ payload: p }); } });
