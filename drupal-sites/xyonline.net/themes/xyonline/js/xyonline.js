jQuery(document).ready(function($) {
    var mmenu = $(".region-primary-menu nav").mmenu({
	// options
    }, {
	// configuration
	clone: true,
        offCanvas: {
            pageSelector: ".dialog-off-canvas-main-canvas"
        }
    });

    var API = mmenu.data("mmenu");

    var $icon = $("#xy-menu");
    $icon.on( "click", function() {
	API.open();
    });

    API.bind( "open:finish", function() {
	setTimeout(function() {
	    $icon.addClass( "is-active" );
	}, 100);
    });
    API.bind( "close:finish", function() {
	setTimeout(function() {
	    $icon.removeClass( "is-active" );
	}, 100);
    });

    var get_submenu = function(i) {
	var sm =  $(".xy-mmenu-slot-" + i.toString());
	if (sm.length < 1)
	    return sm;
	var b = sm.closest("div.block");
	var h2 = b.find("h2").first();
	var submenu = $('<ul>').append(
	    sm.find('a').clone().wrap(
		'<li></li>').parent());
	return $('<li>').append($('<span>').text(h2.text())).append(
	    submenu);
    };

    /* Find submenus to insert */

    var lv = $(".mm-listview"), i = 0, li;
    lv.children("li").each(function() {
	for (i++;  li = get_submenu(i), li.length > 0;  i++) {
	    $(this).before(li);
	}
    });
    for(i++;  li = get_submenu(i), li.length > 0;  i++) {
	lv.append(li);
    }

    API.initPanels(  $(".mm-panel"));

    var search_form = $("#search-block-form");
    $("#block-xyonline-search .xy-search-toggle").on("click", function() {
	search_form.toggleClass("active");
    });

});

