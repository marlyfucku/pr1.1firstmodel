const sequelize = require('./database');
const Car = require('./Car');

async function main() {
  try {
    await sequelize.authenticate();
    console.log('Подключение к базе данных успешно установлено.');

    await sequelize.sync({ force: true });
    console.log('Таблица Cars синхронизирована.');

    await Car.bulkCreate([
      {
        brand: 'Toyota',
        model: 'Camry',
        year: 2023,
        price: 3200000.50,
        isAvailable: true,
      },
      {
        brand: 'BMW',
        model: 'X5',
        year: 2022,
        price: 7500000.00,
        isAvailable: false,
      },
    ]);
    console.log('Данные успешно добавлены.');

    console.log('\n--- Список автомобилей в базе данных ---');
    const cars = await Car.findAll();
    
    cars.forEach((car) => {
      console.log(`Марка: ${car.brand} | Модель: ${car.model} | Год: ${car.year} | Цена: ${car.price} руб. | В наличии: ${car.isAvailable ? 'Да' : 'Нет'}`);
    });

  } catch (error) {
    console.error('Ошибка при работе с базой данных:', error);
  } finally {
    await sequelize.close();
    console.log('\nСоединение с базой данных закрыто.');
  }
}

main();
