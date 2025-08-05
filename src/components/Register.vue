<script>
    
    import InputText from 'primevue/inputtext';
    import Button from 'primevue/button';
    import Divider from 'primevue/divider';



    export default {
        name: "login",

        components:{
            Button,
            InputText,
            Divider,
            
        }
    }
</script>
<template>
    <div class="registerFlex">
        <div class="mainLogin">
            <div class="registerTitle">
                I want to rent a boat
            </div>
            <div class="loginCnt">
                <div class="loginField">
                    <label for="username">E-mail</label>
                    <InputText id="username" type="email" />
                </div>
                <div class="loginField">
                    <label for="username">Username</label>
                    <InputText id="username" type="text" />
                </div>
                <div class="loginField">
                    <label for="password">Password</label>
                    <InputText id="password" type="password" />
                </div>
                <div class="loginField">
                    <label for="password">Confirm Password</label>
                    <InputText id="password" type="password" />
                </div>
                <div class="loginButton">
                    <Button label="Register" icon="pi pi-user" class="w-full max-w-[17.35rem] mx-auto"></Button>
                </div>
            </div>
        </div>
    <div class="w-full md:w-2/12">
        <Divider layout="vertical" class="!hidden md:!flex"><b>OR</b></Divider>
    </div>
        <div class="mainLogin">
            <div class="registerTitle">
                I have a boat, I want to earn money by renting it.
            </div>
            <div class="registerSubtitle">
                After registration as a owner, you will be able to add your boat.
            </div>
            <div class="loginCnt">
                <div class="loginField">
                    <label for="username">E-mail</label>
                    <InputText id="username" type="email" />
                </div>
                <div class="loginField">
                    <label for="username">Username</label>
                    <InputText id="username" type="text" />
                </div>
                <div class="loginField">
                    <label for="password">Password</label>
                    <InputText id="password" type="password" />
                </div>
                <div class="loginField">
                    <label for="password">Confirm Password</label>
                    <InputText id="password" type="password" />
                </div>
                <div class="loginButton">
                    <Button label="Register" icon="pi pi-user" class="w-full max-w-[17.35rem] mx-auto"></Button>
                </div>
            </div>
        </div>
</div>

</template>

<style scoped>

    .registerFlex {
        display: flex;
    }

    .registerSubtitle {
        text-align: center;
    }

    :deep(input){
        background-color: white;
        border: 1px solid grey;
        color:black;
    }

    :deep(button){
        width: 50%;
    }

    :deep(.p-divider-content) {
        background-color: white;
        color: #34d399
    }

    .mainLogin{
        position: relative;
        height: 100vh;  
        display: flex;
        flex-direction: column;
        width: 50%;
    }

    .registerTitle {
        font-size: 2em;
        margin: auto;
        text-align: center;
        font-weight: 700;
        color: #34d399;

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
