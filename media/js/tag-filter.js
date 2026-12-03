$.fn.tagcloud.defaults = {
    size: {start: 1, end: 1, unit: 'em'},
    color: {start: '#f8e0e6', end: '#ff3333'}
};

(function () {
    function init() {
        var $tagLinks = $('#tag_cloud a');
        var $tagGroups = $('#tag_listings .tag-group');
        if (!$tagLinks.length && !$tagGroups.length) return;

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

        function getDefaultTag() {
            if ($tagLinks.length > 0) {
                var bestTag = $tagLinks.eq(0).attr('data-tag') || '';
                var bestCount = parseFloat($tagLinks.eq(0).attr('rel')) || 0;
                $tagLinks.each(function () {
                    var count = parseFloat($(this).attr('rel')) || 0;
                    if (count > bestCount) {
                        bestCount = count;
                        bestTag = $(this).attr('data-tag') || '';
                    }
                });
                return bestTag;
            }
            if ($tagGroups.length > 0) {
                return $tagGroups.eq(0).attr('data-tag') || '';
            }
            return '';
        }

        function applyFilter(tag) {
            var targetTag = tag;
            var $matched = targetTag ? $tagGroups.filter(function () {
                return $(this).attr('data-tag') === targetTag;
            }) : $();
            if ($matched.length === 0) {
                targetTag = getDefaultTag();
                $matched = targetTag ? $tagGroups.filter(function () {
                    return $(this).attr('data-tag') === targetTag;
                }) : $();
            }
            if ($matched.length > 0) {
                $tagGroups.hide();
                $matched.show();
                $tagLinks.removeClass('active').addClass('inactive').filter(function () {
                    return $(this).attr('data-tag') === targetTag;
                }).removeClass('inactive').addClass('active');
                return;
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
    }

    if (document.getElementById('tag_cloud') && document.getElementById('tag_listings')) {
        init();
    } else {
        $(init);
    }
})();
