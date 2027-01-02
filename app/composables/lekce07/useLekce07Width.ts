/** composable smí používat i lifecycle hooky komponenty, která ho zavolá */
export function useLekce07Width() {
    const width = ref<number | null>(null);
    const update = () => {
        width.value = window.innerWidth;
    };

    // běží jen v prohlížeči, takže window tu existuje
    onMounted(() => {
        update();
        window.addEventListener('resize', update);
    });
    // po odchodu ze stránky posluchač uklidit
    onUnmounted(() => window.removeEventListener('resize', update));

    return {width};
}
