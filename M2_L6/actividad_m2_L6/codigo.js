$(document).ready(function(){

  $("#miLista li").css("color", "red");

  $("#miLista").append('<li data-bs-toggle="tooltip" data-bs-placement="top" title="Fui agregado dinámicamente con jQuery">Elemento 4 (agregado dinámicamente)</li>');

  $("#toggleBtn").click(function(){
    if($("#miLista").is(":visible")){
      $("#miLista").hide();
      $(this).text("Mostrar lista");
    } else {
      $("#miLista").show();
      $(this).text("Ocultar lista");
    }
  });

  var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
  var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl);
  });
});