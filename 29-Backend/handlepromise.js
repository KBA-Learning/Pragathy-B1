function getName() {
    return new Promise((resolve, reject) => {

        setTimeout(() => {
            resolve('Niraja');
        }, 3000);

    });
}

  async function displayName() {

    const name = await getName() 
    console.log(name);
}
displayName();