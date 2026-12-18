$(document).ready(function(){

    var $show = $('#show-guidance-toggle');
    var $hide = $('#hide-guidance-toggle');

    // guidance is shown on load
    $show.attr('aria-pressed', 'true');
    $hide.attr('aria-pressed', 'false');

    //show guidance button
    $show.click(function(){
        $show.addClass("active").attr('aria-pressed', 'true');
        $hide.removeClass("active").attr('aria-pressed', 'false');
        $('.guidance-details').removeClass("hidden");
    });

    //hide guidance button
    $hide.click(function(){
        $show.removeClass("active").attr('aria-pressed', 'false');
        $hide.addClass("active").attr('aria-pressed', 'true');
        $('.guidance-details').addClass("hidden");
    });

});
