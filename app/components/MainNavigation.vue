<template>
    <nav>
      <ul>
        <li>
          <NuxtLink to="/">Home</NuxtLink>
        </li>
        <li>
          <NuxtLink :to="{ path: '/dashboard' }">Dashboard</NuxtLink>
        </li>
        <li>
          <NuxtLink :to="{ path: '/about' }">About</NuxtLink>
        </li>
        <li>
          <NuxtLink :to="{ path: '/products' }">Products</NuxtLink>
        </li>
        <li>
          <NuxtLink :to="{ path: '/pricing' }">Pricing</NuxtLink>
        </li>
        <li>
          <NuxtLink :to="{ path: '/contact' }">Contact</NuxtLink>
        </li>
      </ul>
    </nav>
</template>