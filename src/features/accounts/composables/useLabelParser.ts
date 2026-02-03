export const useLabelParser = () => { 
    // parses string like "XXX;YYY" into array [XXX, YYY]
    const parseLabel = (label: string): string[] => {
        return label.split(';').map(tag => tag.trim()).filter(tag => tag.length > 0);
    }
    return { parseLabel };
}