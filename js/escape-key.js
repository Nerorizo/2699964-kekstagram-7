const isEscapeKey = (evt) => evt.key === 'Escape';

const createEscapeHandler = (onEscape, { stopPropagation = false } = {}) => (evt) => {
  if (!isEscapeKey(evt)) {
    return;
  }
  evt.preventDefault();
  if (stopPropagation) {
    evt.stopPropagation();
  }
  onEscape(evt);
};

export { isEscapeKey, createEscapeHandler };
