//diferença de objeto e função, objeto é uma instância, função é um bloco de código reutilizável, const objeto = {}, function const funcao = () => {}

// object 
const activitys = {
    name: 'Café da manhã',
    data: new Date('2025-08-15 08:58'),
    finally: true
}

// lista, array, vetor []
const activityList = [activitys,
    {
        name: 'Reunião',
        data: new Date('2025-08-15 10:00'),
        finally: false
    },
    {
        name: 'Estudo',
        data: new Date('2025-08-15 14:00'),
        finally: true
    }
];

// arrow function
const createActivityItem = (activityList) => {

    let input = '<input type="checkbox"'

    if (activityList.finally) {
        input += ' checked'
    }
    input += '>'
    console.log(input)

    return ` 
        <div>
        ${input}
        <span>${activityList.name}</span>
        <time>${activityList.data.toLocaleString()}</time>
    </div>`
}






const section = document.querySelector("section");
for (let activity of activityList) {
    section.innerHTML += createActivityItem(activity);
}
