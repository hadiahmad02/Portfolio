const imageInput = document.getElementById('image-input');
const gallery = document.querySelector('#gallery');
const addButton = document.querySelector('.btn');

imageInput.addEventListener('change', (e) => {
  const selectedImage = imageInput.files[0];
  const reader = new FileReader();

  reader.addEventListener('load', () => {
    const imageDataUrl = reader.result;
    const newImageContainer = document.createElement('div');
    const newImage = document.createElement('img');
    newImage.src = imageDataUrl;
    newImageContainer.appendChild(newImage);
    gallery.appendChild(newImageContainer);
    gallery.appendChild(addButton);
  });

  reader.readAsDataURL(selectedImage);
});

addButton.addEventListener('click', () => {
  imageInput.click();
});
