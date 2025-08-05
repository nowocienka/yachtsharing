<script>
    import LeftSideBar from './LeftSideBar.vue';
    import BoatComponent from './BoatComponent.vue';

    export default {
        name: "BoatList",

        components: {
            LeftSideBar,
            BoatComponent,
        }
    }

</script>
<template>
    <div class="main">
        <div class="mainLeft">
            <LeftSideBar></LeftSideBar>
        </div>
        <div class="mainRight">
            <BoatComponent></BoatComponent>
            <BoatComponent></BoatComponent>
            <BoatComponent></BoatComponent>
            <BoatComponent></BoatComponent>
            <BoatComponent></BoatComponent>
            <BoatComponent></BoatComponent>
            <BoatComponent></BoatComponent>
            <BoatComponent></BoatComponent>
            <BoatComponent></BoatComponent>
            <BoatComponent></BoatComponent>
            <BoatComponent></BoatComponent>
            <BoatComponent></BoatComponent>
            <BoatComponent></BoatComponent>
            <BoatComponent></BoatComponent>
            <BoatComponent></BoatComponent>
            <BoatComponent></BoatComponent>
            <BoatComponent></BoatComponent>
            <BoatComponent></BoatComponent>
            


        </div>
    </div>
    
</template>
<style scoped>

.main {
    display: flex;
}

.mainLeft {
    padding: 20px;
    border-right: 1px solid lightgrey;
    height: fit-content;
}

.mainRight {
    padding: 20px;
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    row-gap: 25px;;
    justify-content: space-around;
}
</style>