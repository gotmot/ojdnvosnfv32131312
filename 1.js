const citiesDB = {
    'Москва': { temperature: 25, condition: 'солнечно' },
    'Санкт-Петербург': { temperature: 20, condition: 'облачно' },
    'Казань': { temperature: 22, condition: 'солнечно' }
};

async function getWeatherForCities(cities) {
    try {
        const promises = cities.map(city => {
            return new Promise((resolve, reject) => {
                if (citiesDB[city]) {
                    const delay = Math.random() * 1500 + 500;
                    setTimeout(() => {
                        const data = citiesDB[city];
                        resolve({
                            city: city,
                            temperature: data.temperature,
                            condition: data.condition
                        });
                    }, delay);
                } else {
                    reject(new Error('Город не найден'));
                }
            });
        });

        const results = await Promise.allSettled(promises);
        
        results.forEach(result => {
            if (result.status === 'fulfilled') {
                const { city, temperature, condition } = result.value;
                console.log(`${city}: ${temperature}°C, ${condition}`);
            } else {
                console.log(`Город не найден: ${result.reason.message}`);
            }
        });
    } catch (error) {
        console.error('Произошла ошибка:', error.message);
    }
}
async function safeLoadCityData(city) {
    try {
        const data = await loadData(city);
        return data;
    } catch (error) {
        console.error(`Ошибка при загрузке данных для города ${city}:`, error.message);
        return null;
    } finally {
        console.log('Загрузка данных завершена');
    }
}

async function loadData(city) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (citiesDB[city]) {
                resolve(citiesDB[city]);
            } else {
                reject(new Error('Город не найден'));
            }
        }, 1000);
    });
}
getWeatherForCities(['Москва', 'Казань', 'НеизвестныйГород']);

safeLoadCityData('Москва')
    .then(data => {
        if (data) {
            console.log('Данные загружены:', data);
        }
    });
