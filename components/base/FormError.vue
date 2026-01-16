<script setup>
const props = defineProps(["errors"])
</script>

<template>
    <slot> </slot>
    <div :class="{ error: props?.$errors?.length }">
        <!-- <input v-model="stateInputs.props" /> -->
        <div class="input-errors" v-for="error of props?.$errors" :key="error.$uid">
            <div class="error-msg text-red-800">{{ error.$message }}</div>
        </div>
    </div>
</template>
