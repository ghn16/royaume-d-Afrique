// src/composables/useAnimations.js
import { onMounted, onUnmounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Composable pour gérer les animations GSAP
 */
export function useAnimations() {

  /**
   * Animation fade-in sur un élément
   * @param {string|Element} target - Sélecteur ou élément DOM
   * @param {object} options - Options d'animation
   */
  const fadeIn = (target, options = {}) => {
    return gsap.from(target, {
      opacity: 0,
      y: options.y || 30,
      duration: options.duration || 0.8,
      ease: options.ease || 'power3.out',
      ...options
    })
  }

  /**
   * Animation slide-in depuis la gauche
   */
  const slideInLeft = (target, options = {}) => {
    return gsap.from(target, {
      opacity: 0,
      x: -50,
      duration: options.duration || 0.8,
      ease: 'power3.out',
      ...options
    })
  }

  /**
   * Animation slide-in depuis la droite
   */
  const slideInRight = (target, options = {}) => {
    return gsap.from(target, {
      opacity: 0,
      x: 50,
      duration: options.duration || 0.8,
      ease: 'power3.out',
      ...options
    })
  }

  /**
   * Animation stagger pour plusieurs éléments
   */
  const staggerFadeIn = (targets, options = {}) => {
    return gsap.from(targets, {
      opacity: 0,
      y: 30,
      duration: 0.6,
      stagger: options.stagger || 0.15,
      ease: 'power3.out',
      ...options
    })
  }

  /**
   * Animation avec ScrollTrigger
   */
  const animateOnScroll = (target, options = {}) => {
    return gsap.from(target, {
      opacity: 0,
      y: 50,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: target,
        start: options.start || 'top 80%',
        toggleActions: 'play none none none',
        ...options.scrollTrigger
      },
      ...options
    })
  }

  /**
   * Animation de la timeline
   */
  const animateTimeline = (items) => {
    return gsap.from(items, {
      opacity: 0,
      x: -30,
      duration: 0.6,
      stagger: 0.2,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: items,
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    })
  }

  /**
   * Nettoyage des ScrollTriggers
   */
  const cleanupScrollTriggers = () => {
    ScrollTrigger.getAll().forEach(trigger => trigger.kill())
  }

  // Nettoyer lors du démontage du composant
  onUnmounted(() => {
    cleanupScrollTriggers()
  })

  return {
    fadeIn,
    slideInLeft,
    slideInRight,
    staggerFadeIn,
    animateOnScroll,
    animateTimeline,
    cleanupScrollTriggers
  }
}
