(function () {
    let filterPanel;

    function moveFilterToLegend() {
        const options = document.querySelector(
            '#layers-container li[data-layerid="synthese_user"] .mv-layer-options'
        );
        filterPanel = document.getElementById("advancedFilter") ?? filterPanel;

        if (!filterPanel || !options) return;

        filterPanel.querySelector("#filterHeader")?.style.setProperty("display", "none");
        if (filterPanel.nextElementSibling !== options) {
            options.before(filterPanel);
            filterPanel.style.removeProperty("display");
            filterPanel.style.removeProperty("visibility");
        }
        filterPanel.classList.add("filter-in-legend");
        filterPanel.classList.remove("easydrag_enabled");
    }

    const observer = new MutationObserver(moveFilterToLegend);

    function init() {
        mviewer.customLayers.synthese_user?.updateLoadingIndicator?.();
        // L'addon peut charger ou déplacer le panneau après l'ajout de la couche.
        observer.observe(document.getElementById("page-content-wrapper"), {
            childList: true,
            subtree: true
        });
        moveFilterToLegend();
    }

    function destroy() {
        observer.disconnect();
        if (!filterPanel) return;

        // Mviewer a déjà retiré la légende. La référence conserve le panneau et ses événements.
        filterPanel.style.visibility = "hidden";
        filterPanel.classList.remove("filter-in-legend");
        document.getElementById("filter-custom-component")?.appendChild(filterPanel);
    }

    new CustomControl("synthese_user", init, destroy);
})();
