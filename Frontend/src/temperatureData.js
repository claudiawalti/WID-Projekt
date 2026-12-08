export function calculateTemperatureData(daten) {
    const groups = {};
    for (const entry of daten) {
        const temperatureClass =
         Math.floor(entry.temperature / 5) * 5;
        if (groups[temperatureClass] === undefined) {
            groups[temperatureClass] = {
                temperature: temperatureClass,
                total: 0,
                hours: 0
            };
        }
    groups[temperatureClass].hours += 1;

    }
    const result = [];

    for (const key in groups) {
        const group = groups[key];
        result.push({
            temperature: group.temperature,
            total: group.total,
            hours: group.hours,
            average: group.total / group.hours
        });
}

return result;
}