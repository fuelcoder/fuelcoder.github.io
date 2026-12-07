<script setup>
import { useI18n } from "../composables/useI18n";

const { t } = useI18n();
const currentYear = new Date().getFullYear();
</script>

<template>
  <footer class="site-footer" id="about">
    <div class="container">
      <div class="footer-top">
        <div class="footer-brand">
          <div class="footer-brand-name">FuelCoder's Zoo</div>
          <p class="footer-tagline">Praise to God</p>
        </div>

        <div class="footer-columns">
          <div class="footer-col">
            <h4 class="footer-col-title">{{ t("footer.products") }}</h4>
            <ul>
              <li><RouterLink to="/codog">codog</RouterLink></li>
              <li><RouterLink to="/catcut">catcut</RouterLink></li>
              <li><RouterLink to="/roostime">roostime</RouterLink></li>
            </ul>
          </div>

          <div class="footer-col">
            <h4 class="footer-col-title">{{ t("footer.connect") }}</h4>
            <ul>
              <li>
                <a
                  href="https://github.com/fuelcoder"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  github.com/fuelcoder
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <p class="copyright">
          Copyright © {{ currentYear }} Solomon.
          {{ t("footer.rights") }}
        </p>
      </div>
    </div>
  </footer>
</template>
