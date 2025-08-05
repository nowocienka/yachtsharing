<script>
    
    import InputText from 'primevue/inputtext';
    import Button from 'primevue/button';

    export default {
        name: "login",

        components:{
            Button,
            InputText
        }
    }
</script>
<template>

<div class="mainLogin">
    <div class="loginCnt">
        <div class="loginField">
            <label for="username">Username</label>
            <InputText id="username" type="text" />
        </div>
        <div class="loginField">
            <label for="password">Password</label>
            <InputText id="password" type="password" />
        </div>
        <div class="loginButton">
            <Button label="Login" icon="pi pi-user" class="w-full max-w-[17.35rem] mx-auto"></Button>
        </div>
    </div>
</div>
</template>

<style scoped>

    :deep(input){
        background-color: white;
        border: 1px solid grey;
        color: black;
    }

    :deep(bbutton){
        width: 50%;
    }

    .mainLogin{
        position: relative;
        background-color:white;
        height: 100vh;  
        display: flex;
    }

    .loginCnt{
        margin:auto;
        padding:  50px;
        border:  1px solid lightgrey;
        border-radius: 5px;
    }

    .loginField{
        display:flex;
        flex-direction: column;
        gap: 5px;
        padding: 10px;
        }

    .loginButton{
        display: flex;
        margin-top: 20px;
    }
</style>
