$.fn.tagcloud.defaults = {
    size: {start: 1, end: 1, unit: 'em'},
    color: {start: '#f8e0e6', end: '#ff3333'}
};

$(function () {
    var $tagLinks = $('#tag_cloud a');
    var $tagGroups = $('#tag_listings .tag-group');

    if ($tagLinks.length) {
        $tagLinks.tagcloud();
    }

    function getHashTag() {
        var raw = window.location.hash.replace(/^#/, '');
        if (!raw) return '';
        try {
            return decodeURIComponent(raw);
        } catch (e) {
            return raw;
        }
    }

    function applyFilter(tag) {
        if (tag) {
            var $matched = $tagGroups.filter(function () {
                return $(this).attr('data-tag') === tag;
            });
            if ($matched.length > 0) {
                $tagGroups.hide();
                $matched.show();
                $tagLinks.removeClass('active').addClass('inactive').filter(function () {
                    return $(this).attr('data-tag') === tag;
                }).removeClass('inactive').addClass('active');
                return;
            }
        }
        $tagGroups.show();
        $tagLinks.removeClass('active inactive');
    }

    function setHash(tag) {
        var targetHash = tag ? '#' + encodeURIComponent(tag) : '';
        if (window.history && window.history.pushState) {
            try {
                var targetUrl = targetHash || (window.location.pathname + window.location.search);
                window.history.pushState(null, '', targetUrl);
                return;
            } catch (e) {}
        }
        window.location.hash = targetHash;
    }

    $tagLinks.on('click', function (e) {
        e.preventDefault();
        var tag = $(this).attr('data-tag');
        setHash(tag);
        applyFilter(tag);
    });

    $(window).on('hashchange popstate', function () {
        applyFilter(getHashTag());
    });

    applyFilter(getHashTag());
});
