function greeting(name) {
    console.log(`Привет, ${name}`);
}

function print_characteristics(processor, ram, video_card = "нет") {
    console.log(`У тебя стоит процессор: ${processor}; Видеокарта: ${video_card}; Оперативная память: ${ram}`);
}

function check_temperature() {
    let normal_temperature = 0;
    let abnormal_temperature = 0;
    let timerid = setInterval(() => (Math.round(Math.random() * 65 + 35) < 80) ? normal_temperature += 1 : abnormal_temperature += 1, 1000);
    setTimeout(() => {clearInterval(timerid); (normal_temperature > abnormal_temperature) ? alert("С процессором все нормально") : alert("Нужно проверить процессор")}, 20000);
}

function do_undervolting(video_card) {
    console.log(`Давайте сделаем андервольтинг вашей ${video_card}!`);
    let voltage = 1;
    let frequency = "1900MHz";
    let gpuTemperature = 70;
    let variant = 1;
    while (variant > 0) {
        variant = Math.floor(Math.random() * (3 - 0 + 1)) + 0;
        voltage -= 0.025;
        gpuTemperature -= 2;
    }
    console.log(`Вот чего мы добились при андервольтинге:\nВольтаж: ${voltage}; Температура: ${gpuTemperature}; Частота: ${frequency}.`);
}

let do_cleaning = () => setTimeout(() => console.log("Мы почистили ваш компьютер и заменили термопасту.\nВы полностью готовы покорять новые игры"), 5000);

let video_card = "Intel(R) UHD Graphics 620 (128mb), NVIDIA GeForce MX110 (2gb)";
greeting("Ваня");
print_characteristics("Intel(R) Core(TM) i5-8265U", "8gb", video_card);
check_temperature();
do_undervolting(video_card);
agreement = confirm("Хотите почистим ваш компьютер?");
if (agreement) {
    do_cleaning();
}