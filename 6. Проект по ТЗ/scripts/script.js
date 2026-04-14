$(document).ready(function() {

$("#burger").on("click", function () {
  $("#menu").addClass("open");
});

$("#menuClose").on("click", function () {
  $("#menu").removeClass("open");
});

$("#menu a").on("click", function () {
  $("#menu").removeClass("open");
});





const swiper = new Swiper('.products-slider', {

  slidesPerView: 1,
  spaceBetween: 30,
  loop: true,

  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  }

});


$('.project__image').magnificPopup({
  delegate: "a",
  type: "image",
})



  let isOpen = false;

  $('.other').on('click', function () {
    isOpen = !isOpen;
    
    if (isOpen) {
      $('.description-none').addClass('active');
      $(this).find('.other__text')
        .html('Скрыть проекты <img src="images/down.png" alt="next">');
    } else {
      $('.description-none').removeClass('active');
      $(this).find('.other__text')
        .html('Посмотреть ещё 3 проекта <img src="images/next.png" alt="next">');
    }
  });






  $('#order-form').on('submit', function(e) {
  e.preventDefault();

  let isValid = true;

  
  $('.error-message').remove();
  $('input').removeClass('error');

  const name = $('#name');
  const phone = $('#phone');

  
  if (name.val().trim() === '') {
    isValid = false;
    name.addClass('error');
    name.after('<div class="error-message">Напишите пожалуйста имя</div>');
  }

  
  if (phone.val().trim() === '') {
    isValid = false;
    phone.addClass('error');
    phone.after('<div class="error-message">Введите телефон</div>');
  }

  let checkInput = $('input[name="agreed"]');

  if (!checkInput.is(':checked')) {
    isValid = false;
    $('.text-input').parent().after('<div class="error-message">Необходимо согласие</div>');
  }

  if (!isValid) return;

  
  $.ajax({
    url: 'https://testologia.ru/checkout',
    method: 'POST',
    dataType: 'json',
    data: {
      name: name.val(),
      phone: phone.val(),
      agreed: checkInput.is(':checked') ? 1 : 0
    },
    success: function(response) {
      if (response.success === 1) {
        $('#order-form').html('<p>Спасибо, мы свяжемся с вами в ближайшее время!</p>');
      } else {
        alert('Произошла ошибка, попробуйте снова');
      }
    },
    error: function() {
      alert('Ошибка при отправке запроса. Попробуйте позже.');
    }
  });
});

$("#phone, #phone-one").mask("+375 (99) 999-99-99");



  const $openPopupBtn = $('#openPopup');
  const $popupOverlay = $('#popupOverlay');
  const $closePopupBtn = $('#closePopup');
  const $tourForm = $('#tourForm');
  const $successMessage = $('.success-message');

  function showError($input, message) {
    $input.css('border-color', 'red');
    $input.next().text(message);
  }

  function clearError($input) {
    $input.css('border-color', '');
    $input.next().text('');
  }

  $openPopupBtn.on('click', function () {
    $popupOverlay.css('display', 'flex');
  });

  $closePopupBtn.on('click', function () {
    $popupOverlay.hide();
  });

  $popupOverlay.on('click', function (e) {
    if (e.target === this) {
      $popupOverlay.hide();
    }
  });

  $tourForm.on('submit', function (e) {
    e.preventDefault();

    const $name = $tourForm.find('[name="name"]');
    const $email = $tourForm.find('[name="email"]');
    const $phone = $tourForm.find('[name="phone"]');

    let valid = true;

    if (!$name.val().trim()) {
      showError($name, 'Введите ваше имя');
      valid = false;
    } else clearError($name);

    if (!$email.val().trim()) {
      showError($email, 'Введите ваш email');
      valid = false;
    } else clearError($email);

    if (!$phone.val().trim()) {
      showError($phone, 'Введите ваш телефон');
      valid = false;
    } else clearError($phone);

    if (!valid) return;

    const formData = new FormData();
    formData.append('name', $name.val());
    formData.append('email', $email.val());
    formData.append('phone', $phone.val());

    $.ajax({
      url: 'https://testologia.ru/checkout',
      method: 'POST',
      data: formData,
      processData: false,
      contentType: false,
      success: function (data) {
        if (data.success) {
          $tourForm.hide();
          $successMessage.show();
        } else {
          alert('Произошла ошибка. Попробуйте еще раз.');
        }
      },
      error: function () {
        alert('Произошла ошибка сети. Попробуйте позже.');
      }
    });
  });


new WOW({
    boxClass: "wow",
    animateClass: "animate__animated",
    offset: 100,
    mobile: true,
    live: true,
  }).init();



$('.tech-item__line').on('click', function () {

    const target = $(this).data('target');

    const content = $('.' + target).html();
    $('.item__information')
      .html(content)
      .fadeIn(200);
  });

  
});

