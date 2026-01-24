<script setup>
function onChange(e) {
    console.log(e?.target?.value)
}
</script>

<template>
    <div class="bg-slate-200 h-screen">
        <h1>Welcome to the Home Page</h1>
        <input type="text" @input="onChange"/>
    </div>
</template>
