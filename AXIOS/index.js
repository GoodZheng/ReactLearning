import axios from axios;

function f1() {
    const url = 'https://echo.apifox.com/get'
    axios({
        method: 'get',
        url: url,
    })
}

f1();


function f2() {
    const url = 'https://echo.apifox.com/post'
    axios.get(url)
}
f2();