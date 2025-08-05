<script>
import Slider from 'primevue/slider';
import Button from 'primevue/button';
import ToggleSwitch from 'primevue/toggleswitch';
import Checkbox from 'primevue/checkbox';
import InputText from 'primevue/inputtext';
import FloatLabel from 'primevue/floatlabel';

export default{

    name: "LeftSideBar",
    data() {
        return {
            value: [20, 80],
            length: 15,
            hp: 400,
            superOwner: true,
            instantBooking: true,
            pizza: null
        }
    },
    components: {
        Slider,
        Button,
        ToggleSwitch,
        Checkbox,
        InputText,
        FloatLabel
    }
}
</script>

<template>
    <div class="left-side-bar-main">
    <div class="left-side-bar-section">
        <div class="section-title">Boat type</div>
    <div class="form-check first-line-checkbox-motor" >
        <Checkbox v-model="pizza" inputId="ingredient1" name="pizza" value="Motor" />
        <label for="ingredient1" class="ml-2"> Motor </label>
</div>
<div class="form-check second-line-checkbox-motor" >
    <Checkbox v-model="pizza" inputId="ingredient1" name="pizza" value="Motor" />
        <label for="ingredient1" class="ml-2"> Motorboat </label>
</div>
<div class="form-check second-line-checkbox-motor" >
    <Checkbox v-model="pizza" inputId="ingredient1" name="pizza" value="Motor" />
    <label for="ingredient1" class="ml-2"> RIB </label>
</div>
<div class="form-check second-line-checkbox-motor" >
    <Checkbox v-model="pizza" inputId="ingredient1" name="pizza" value="Motor" />
    <label for="ingredient1" class="ml-2"> Jet ski </label>
</div>
<div class="form-check second-line-checkbox-motor" >
    <Checkbox v-model="pizza" inputId="ingredient1" name="pizza" value="Motor" />
    <label for="ingredient1" class="ml-2"> Houseboat </label>
</div>
<div class="form-check second-line-checkbox-motor" >
    <Checkbox v-model="pizza" inputId="ingredient1" name="pizza" value="Motor" />
    <label for="ingredient1" class="ml-2"> Boat without licence </label>
</div>
<div class="form-check second-line-checkbox-motor" >
    <Checkbox v-model="pizza" inputId="ingredient1" name="pizza" value="Motor" />
    <label for="ingredient1" class="ml-2"> Motor yacht </label>
</div>
<div class="form-check first-line-checkbox-sail" >
    <Checkbox v-model="pizza" inputId="ingredient1" name="pizza" value="Motor" />
    <label for="ingredient1" class="ml-2"> Sail </label>
</div>
<div class="form-check second-line-checkbox-sail" >
    <Checkbox v-model="pizza" inputId="ingredient1" name="pizza" value="Motor" />
    <label for="ingredient1" class="ml-2"> Sailboat </label>
</div>
<div class="form-check second-line-checkbox-sail" >
    <Checkbox v-model="pizza" inputId="ingredient1" name="pizza" value="Motor" />
    <label for="ingredient1" class="ml-2"> Catamaran </label>
</div>
<div class="form-check second-line-checkbox-sail" >
    <Checkbox v-model="pizza" inputId="ingredient1" name="pizza" value="Motor" />
    <label for="ingredient1" class="ml-2"> Gulet </label>
</div>
<div class="form-check second-line-checkbox-sail" >
    <Checkbox v-model="pizza" inputId="ingredient1" name="pizza" value="Motor" />
    <label for="ingredient1" class="ml-2"> Sailing yacht </label>
</div>
</div>
<div class="left-side-bar-section">
    <div class="section-title">Price per day</div>
    <div class="input-cnt">
        <div class="inputDiv">
        <label>
            Minimum
        </label>
        <div class="priceinput">
            <span class="euro">€</span>
            <input class="test-input" v-model.number="value[0]" />

        </div>
        </div>
        <div class="midleDiv">-</div>
        <div class="inputDiv">
        <label>
            Maximum
        </label>
        <div class="priceinput">
            <span class="euro">€</span>
            <input class="test-input" v-model.number="value[1]" />

        </div>
        </div>        
    </div>
    <Slider v-model="value" range class="w-56" style="margin-bottom:20px;"/>
</div>
<div class="left-side-bar-section">
    <div class="number-section">
        <span class="section-title">Number of people</span>
        <div class="section-tag-value">
            <Button icon="pi pi-minus" severity="success" rounded aria-label="Search" />
                <input class="numbers-input"/>
            <Button icon="pi pi-plus" severity="success" rounded aria-label="Search" />
        </div>
    </div>
    <div class="number-section">
        <span class="section-title">Number of cabins</span>
        <div class="section-tag-value">
            <Button icon="pi pi-minus" severity="success" rounded aria-label="Search" />
                <input class="numbers-input"/>
            <Button icon="pi pi-plus" severity="success" rounded aria-label="Search" />
        </div>
    </div>
    <div class="number-section">
        <span class="section-title">Number of berths</span>
        <div class="section-tag-value">
            <Button icon="pi pi-minus" severity="success" rounded aria-label="Search" />
                <input class="numbers-input"/>
            <Button icon="pi pi-plus" severity="success" rounded aria-label="Search" />
        </div>
    </div>
    </div>
    <div class="left-side-bar-section">
    <div class="section-title">Boat length 0 - {{this.length}}+ m</div>
    

    <Slider v-model="length" max="15" :step="1" class="w-56" style="margin-bottom:20px;" />
   
    </div>
    <div class="left-side-bar-section">
    <div class="section-title">Boat length 0 - {{this.hp}}+ HP</div>
    

    <Slider v-model="hp" max="400" :step="20" class="w-56" style="margin-bottom:20px;"/>
    </div>
    <div class="left-side-bar-section">
        <div class="number-section">
        <div class="title-container">
            <span class="section-title">Super Owners</span>
            <small class="title-description">Rent from well reputed boat owners</small>
        </div>


        <div class="section-tag-value">
            <ToggleSwitch v-model="superOwner"/>
        </div>
        </div>
        <div class="number-section">
            <div class="title-container">
                <span class="section-title">Instant booking</span>
                <small class="title-description">Book without waiting for owner's confirmation</small>
            </div>
        
        <div class="section-tag-value">
            <ToggleSwitch v-model="instantBooking"/>
        </div>
    </div>
    </div>
    <div class="left-side-bar-section">
        <span class="section-title">Ideal for</span>
        <div class="form-check second-line-checkbox-sail" >
        <Checkbox v-model="pizza" inputId="ingredient1" name="pizza" value="Motor" />
    <label for="ingredient1" class="ml-2"> Wakeboard and water skis </label>
    </div>
    <div class="form-check second-line-checkbox-sail" >
        <Checkbox v-model="pizza" inputId="ingredient1" name="pizza" value="Motor" />
    <label for="ingredient1" class="ml-2"> Water-based activities </label>
    </div>
    <div class="form-check second-line-checkbox-sail" >
        <Checkbox v-model="pizza" inputId="ingredient1" name="pizza" value="Motor" />
    <label for="ingredient1" class="ml-2"> Unique experience </label>
    </div>
    <div class="form-check second-line-checkbox-sail" >
        <Checkbox v-model="pizza" inputId="ingredient1" name="pizza" value="Motor" />
    <label for="ingredient1" class="ml-2"> Fishing </label>
    </div>
    <div class="form-check second-line-checkbox-sail" >
        <Checkbox v-model="pizza" inputId="ingredient1" name="pizza" value="Motor" />
    <label for="ingredient1" class="ml-2"> Events </label>
    </div>
    <!--
        <div class="form-check" >
                <input class="form-check-input" type="checkbox" value="" id="flexCheckChecked">
                <label class="form-check-label" for="flexCheckChecked">
                     Wakeboard and water skis
                </label>
        </div>
        <div class="form-check" >
                <input class="form-check-input" type="checkbox" value="" id="flexCheckChecked">
                <label class="form-check-label" for="flexCheckChecked">
                     Water-based activities
                </label>
        </div>
        <div class="form-check" >
                <input class="form-check-input" type="checkbox" value="" id="flexCheckChecked">
                <label class="form-check-label" for="flexCheckChecked">
                     Unique experience
                </label>
        </div>
        <div class="form-check" >
                <input class="form-check-input" type="checkbox" value="" id="flexCheckChecked">
                <label class="form-check-label" for="flexCheckChecked">
                     Fishing
                </label>
        </div>
        <div class="form-check" >
                <input class="form-check-input" type="checkbox" value="" id="flexCheckChecked">
                <label class="form-check-label" for="flexCheckChecked">
                     Events
                </label>
        </div>
    -->
    </div>

    <div class="left-side-bar-section">
        <span class="section-title">Equipment</span>
        
    <div class="form-check second-line-checkbox-sail" >
        <Checkbox v-model="pizza" inputId="ingredient1" name="pizza" value="Motor" />
    <label for="ingredient1" class="ml-2"> Wakeboard </label>
    </div>
    <div class="form-check second-line-checkbox-sail" >
        <Checkbox v-model="pizza" inputId="ingredient1" name="pizza" value="Motor" />
    <label for="ingredient1" class="ml-2"> Towable Tube </label>
    </div>
    <div class="form-check second-line-checkbox-sail" >
        <Checkbox v-model="pizza" inputId="ingredient1" name="pizza" value="Motor" />
    <label for="ingredient1" class="ml-2"> Watermaker </label>
    </div>
    <div class="form-check second-line-checkbox-sail" >
        <Checkbox v-model="pizza" inputId="ingredient1" name="pizza" value="Motor" />
    <label for="ingredient1" class="ml-2"> Generator </label>
    </div>
    <div class="form-check second-line-checkbox-sail" >
        <Checkbox v-model="pizza" inputId="ingredient1" name="pizza" value="Motor" />
    <label for="ingredient1" class="ml-2"> Air Conditioning </label>
    </div>
    <!--
        <div class="form-check" >
                <input class="form-check-input" type="checkbox" value="" id="flexCheckChecked">
                <label class="form-check-label" for="flexCheckChecked">
                     Wakeboard
                </label>
        </div>
        <div class="form-check" >
                <input class="form-check-input" type="checkbox" value="" id="flexCheckChecked">
                <label class="form-check-label" for="flexCheckChecked">
                     Towable Tube
                </label>
        </div>
        <div class="form-check" >
                <input class="form-check-input" type="checkbox" value="" id="flexCheckChecked">
                <label class="form-check-label" for="flexCheckChecked">
                     Watermaker
                </label>
        </div>
        <div class="form-check" >
                <input class="form-check-input" type="checkbox" value="" id="flexCheckChecked">
                <label class="form-check-label" for="flexCheckChecked">
                     Generator
                </label>
        </div>
        <div class="form-check" >
                <input class="form-check-input" type="checkbox" value="" id="flexCheckChecked">
                <label class="form-check-label" for="flexCheckChecked">
                     Air Conditioning
                </label>
        </div>
    -->    
    </div>
    <div class="left-side-bar-section">
        <div class="number-section">
            <div class="title-container">
                <span class="section-title">Free cancellation</span>
                <small class="title-description">Refunds possible up to the day before departure</small>
            </div>
        <div class="section-tag-value">
            <ToggleSwitch v-model="superOwner"/>
        </div>
        </div>
        <div class="number-section">
        <div class="title-container">
                <span class="section-title">Best rated <i class="pi pi-star-fill
" style="color:#34d399;"></i></span>
                <small class="title-description">Only display boats with a rating over 4 stars</small>
            </div>
        <div class="section-tag-value">
            <ToggleSwitch v-model="instantBooking"/>
        </div>
        </div>
    </div>



</div>
</template>

<style scoped>

.left-side-bar-main {
    width: 25vw;
}

:deep(.p-panel .p-panel-header) {
    background-color: var(--teal-500);
    border-color: var(--teal-500);
    color: #ffffff;
}

:deep(.p-panel .p-panel-content) {
    border-color: var(--teal-500);
}
:deep(.p-checkbox-box) {
    background: white;
}


label {
    padding: 0 10px;
}

    .form-check{
        margin: 10px 0px;
        padding:0 5px;
    }
   
    .input-cnt{
        margin-bottom: 15px;
        display: flex;
        justify-content: space-around;
    }

    .price-input{
        text-align: center;
        width: 100px;
        background-color: white;
        border: 1px solid lightgray;
        border-radius: 5px;
        color: black;
    }

    .price-input:focus{
        outline: none !important;
        border-color: #34d399;

    }

    .left-side-bar-section {
        border-bottom: 1px solid grey;
        padding: 15px 0;
    }
    
    .section-title {
        color: grey;
        margin-top: 5px;
        margin-bottom: 0px;
        font-size: 1em;
        font-weight: 600;
    }

    .second-line-checkbox-motor {
        margin-left: 10px;
    }

    .second-line-checkbox-sail {
        margin-left: 10px;
    }

    .section-tag{
        color: grey;
        margin-top: 5px;
        font-weight: 500;
        display: block;
    }

    .number-section{
        display: flex;
        justify-content: space-between;
    }

    .p-checkbox-box {
        background: white ;
    }

    .inputDiv {
        display:flex;
        flex-direction:column;
        border: 1px solid lightgrey;
        border-radius: 5px;
        width: 10em;
    }

    .inputDiv:focus-within {
        border-color: #34d399;
    }

    .test-input {
        background: transparent;
        border: none;
        outline: none;
        color: black;
        padding: 5px;
        text-align: left;
        width: 80%;
    }

    .test-input:focus{
        border-color: #34d399;
    }

    .priceinput{
        display: flex;
        justify-content: space-around;
    }

    .euro{
        display: block;
        width: 20%;
        padding: 5px 10px;
    }

    .numbers-input{
        background: white;
        margin: 0 5px;
        border: 1px solid lightgrey;
        border-radius: 5px;
        color: black;
        width: 30px;
        text-align: center;


    }

    .numbers-input:focus{
        border-color:#34d399;
        outline: none !important;
    }

    :deep(button){
        transform: scale(.55);
    }

    .midleDiv{
        display:flex;
        align-items: center;
    }

    .title-container {
        display: flex;
        flex-direction: column;
    }

    .title-description {

    }
</style>