$(document).ready(function() {
    function closeUI() {
        $('.popup').fadeOut(200);
        $(".weapon_list").empty();
        $(".container").fadeOut(100);
        $.post('http://esx_shops/NUIFocusOff');
    }

    window.addEventListener('message', function(event) {
        var item = event.data;
        if (item.action == 'showMenu') {
            $(".container").fadeIn(100);
            for (var i = 0; i < item.items.length; i++) {
                var weapon = `
                    <div class="weapon">
                        <img class="weapon_avata" src="nui://esx_inventoryhud/html/img/items/${item.items[i].name}.png" alt="Weapon Avatar">
                        <div class="weapon_name">${item.items[i].label}</div>
                        <div class="weapon_price">$${item.items[i].price}</div>
                        <img class="weapon_buy" src="img/buy.svg" alt="Buy" data-name="${item.items[i].name}" data-price="${item.items[i].price}">
                    </div>`;
                $(".weapon_list").append(weapon);
            }
        }
    });

    $('.weapon_list').on('click', '.weapon_buy', function() {
        var name = $(this).data('name');
        var price = $(this).data('price');
        $('.popup').css('display', 'flex');
        $('#popupYes').data('name', name);
        $('#popupYes').data('price', price);
    });

    $('#popupYes').click(function() {
        var name = $(this).data('name');
        var price = $(this).data('price');
        $.post('http://esx_shops/buy', JSON.stringify({
            item: name,
            price: price
        }));
        closeUI();
    });

    $('#popupNo').click(function() {
        $('.popup').fadeOut(200);
    });

    $(document).keyup(function(e) {
        if (e.key === "Escape") {
            closeUI();
        }
    });

    $(document).mousedown(function(e) {
        if (e.which == 3) { // Right-click
            closeUI();
        }
    });
});
