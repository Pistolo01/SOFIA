export function initRouter() {
    const views = Array.from(document.querySelectorAll('.view'));

    function showView(viewId) {
        const exists = views.some((v) => v.id === viewId);
        if (!exists) return;

        views.forEach((view) => {
            view.classList.toggle('is-active', view.id === viewId);
        });
    }

    document.addEventListener('click', (event) => {
        const trigger = event.target.closest('[data-target-view]');
        if (!trigger) return;
        showView(trigger.dataset.targetView);
    });

    return { showView };
}