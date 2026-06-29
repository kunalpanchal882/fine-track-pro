const registerForm = document.querySelector('.registerform')
const loginForm = document.querySelector('.loginForm')
const registrationUsername = document.querySelector('#rgusername')
const loginUsername = document.querySelector('#loginUsername')
const registrationPassword = document.querySelector('#rgpassword')
const loginPassword = document.querySelector('#loginPassword')

function registerUser(name,rgpassword) {
    registerForm.addEventListener('submit',function (e) {
    e.preventDefault()
    let userName = (name.value).trim()
    let password = (rgpassword.value).trim()

    if(userName === ''){
        alert('username should not be empity')
        return
    }

    if(password.length === 0){
        alert('passsword should not be empity')
        return
    }
  
    const users = JSON.parse(localStorage.getItem('registerUser')) || []

    // create obj
      const obj = {
          userName:userName,
          password:password
      }

    //   duplicate checking
    const isUserExist = users.some(users => users.userName === userName)

    if(isUserExist) {
        alert("user already exist") 
        return
    }

   users.push(obj)

    localStorage.setItem('registerUser',JSON.stringify(users))

    registerForm.reset()
    alert("user register successfully")

    window.location.replace("/login.html");
    
})
}

function logIn(name,loginPassword) {
    loginForm.addEventListener('submit',function (e) {
        e.preventDefault()
        const userName =(name.value).trim()
        const password = (loginPassword.value).trim()

        if(userName === ''){
            alert('username should not be empity')
            return
        }
        
        if(password.length === 0){
            alert('password should not be empity')
            return
        }

        const user = JSON.parse(localStorage.getItem('registerUser'))

        if(user === null){
            alert('Please regisetr first')
            window.location.replace("/Register.html");
            return
        }

         // create obj
      const obj = {
          userName:userName,
          password:password
      }

        const IsUserExist = user.find(user => user.userName === userName)

        if(!IsUserExist){
            alert("user not found")
            return
        }

        if(IsUserExist.password !== password){
           alert('incorrect password')
           return
        }

        localStorage.setItem('user',JSON.stringify(IsUserExist))
        alert("Login Successfully")

        window.location.replace('./index.html')


    })
}

if(registerForm){
    registerUser(registrationUsername,registrationPassword)
}

if(loginForm){
    logIn(loginUsername,loginPassword)
}



