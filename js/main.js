$(function () {

/*=================================================
    Load
===================================================*/    
    window.addEventListener('load', () => {
        //要素の高さを一番高いものに合わせる
        setEqualHeight('.plans__flex--item');
        // setEqualHeight('.page-works__grid--item');
    });

/*=================================================
    リサイズ
===================================================*/    
    window.addEventListener('resize', () => {
        //要素の高さを一番高いものに合わせる        
        setEqualHeight('.plans__flex--item');
        // setEqualHeight('.page-works__grid--item');
    });


/*=================================================
    ハンバーガ―メニュー
===================================================*/
  // ハンバーガーメニューをクリックした時
    $(".toggle-btn").on("click", function () {
        $("header").toggleClass("open");
    });

    // メニューのリンクをクリックした時、ナビ非表示
    $("nav").on("click", function () {
        $("header").removeClass("open");
    });

/*=================================================
    TOPへ戻る
===================================================*/
    const $backToTop = $('#js-back-to-top');

    // スクロールイベント
    $(window).on('scroll', function () {
        if ($(this).scrollTop() > 700) {
            $backToTop.addClass('is-show');
        } else {
            $backToTop.removeClass('is-show');
        }
    });

    // スムーススクロール
    $backToTop.on('click', function (e) {
        e.preventDefault();
        $('html, body').animate({ scrollTop: 0 }, 600);
    });


/*=================================================
    要素の高さを一番高いものに合わせる
===================================================*/
    function setEqualHeight(selector) {
        const items = document.querySelectorAll(selector);
        let maxHeight = 0;
        items.forEach(item => {
            item.style.height = 'auto'; // 一旦リセット
            if (item.offsetHeight > maxHeight) {
                maxHeight = item.offsetHeight;
            }
        });
        items.forEach(item => {
            item.style.height = maxHeight + 'px';
        });
    }

/*=================================================
    Inview（画面に表示されたタイミングで処理を実行）
===================================================*/
    $(window).scroll(function () {

        $(".js-fade").each(function () {
            var scroll = $(window).scrollTop();
            var target = $(this).offset().top;
            var windowHeight = $(window).height();
            if (scroll > target - windowHeight / 2) {
                // outerHeight()はpaddingを含めた高さを取得する
                $(this).addClass("is-show");
            }
        });
    });
});
