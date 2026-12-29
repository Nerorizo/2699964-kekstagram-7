const RANDOM_PHOTOS_COUNT = 10;

const Filter = {
  DEFAULT: 'filter-default',
  RANDOM: 'filter-random',
  DISCUSSED: 'filter-discussed',
};

const filtersElement = document.querySelector('.img-filters');
const filtersForm = filtersElement.querySelector('.img-filters__form');
const filterButtons = Array.from(filtersForm.querySelectorAll('.img-filters__button'));

let currentFilter = Filter.DEFAULT;
let photos = [];

let discussedPhotos = [];

const sortRandomly = () => Math.random() - 0.5;

const sortByComments = (photoA, photoB) => photoB.comments.length - photoA.comments.length;

const getFilteredPhotos = () => {
  switch (currentFilter) {
    case Filter.RANDOM:
      return photos.slice().sort(sortRandomly).slice(0, RANDOM_PHOTOS_COUNT);
    case Filter.DISCUSSED:
      return discussedPhotos.slice();
    case Filter.DEFAULT:
    default:
      return photos.slice();
  }
};

const initFilters = (loadedPhotos, onFilterChange) => {
  photos = loadedPhotos.slice();
  discussedPhotos = loadedPhotos.slice().sort(sortByComments);
  filtersElement.classList.remove('img-filters--inactive');

  filtersForm.addEventListener('click', (evt) => {
    const clickedButton = evt.target.closest('.img-filters__button');
    if (!clickedButton || clickedButton.id === currentFilter) {
      return;
    }

    currentFilter = clickedButton.id;
    filterButtons.forEach((button) => {
      button.classList.toggle('img-filters__button--active', button === clickedButton);
    });

    onFilterChange(getFilteredPhotos());
  });
};

export { initFilters };
