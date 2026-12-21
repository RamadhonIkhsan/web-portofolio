"use client";

import React, { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { RollingNumber } from "@/components/ui/RollingNumber";
import { PixelMosaicCanvas } from "@/components/ui/PixelMosaicCanvas";

interface ToolItem {
  id: string;
  name: string;
  category: string;
  experience: string;
  color: string;
  renderMutedIcon: () => React.ReactNode;
  renderColoredIcon: () => React.ReactNode;
}

const TOOLS: ToolItem[] = [
  {
    id: "nextjs",
    name: "REACT & NEXT.JS",
    category: "FRONTEND",
    experience: "INTERACTIVE WEB APPS",
    color: "#000000",
    renderMutedIcon: () => (
      <svg className="w-8 h-8 fill-current text-[var(--fg)] opacity-50" viewBox="0 0 180 180">
        <mask height="180" id="mask-next-muted" maskUnits="userSpaceOnUse" width="180" x="0" y="0">
          <circle cx="90" cy="90" fill="white" r="90" />
        </mask>
        <g mask="url(#mask-next-muted)">
          <circle cx="90" cy="90" fill="currentColor" r="90" />
          <path d="M149.508 157.438L69.147 54H54V125.97H66.1136V69.3836L139.999 164.845C143.333 162.614 146.509 160.138 149.508 157.438Z" fill="white" />
          <rect fill="white" height="72" width="12" x="115" y="54" />
        </g>
      </svg>
    ),
    renderColoredIcon: () => (
      <svg className="w-8 h-8" viewBox="0 0 180 180">
        <mask height="180" id="mask-next-col" maskUnits="userSpaceOnUse" width="180" x="0" y="0">
          <circle cx="90" cy="90" fill="white" r="90" />
        </mask>
        <g mask="url(#mask-next-col)">
          <circle cx="90" cy="90" fill="#000000" r="90" />
          <path d="M149.508 157.438L69.147 54H54V125.97H66.1136V69.3836L139.999 164.845C143.333 162.614 146.509 160.138 149.508 157.438Z" fill="url(#next-gradient)" />
          <rect fill="#ffffff" height="72" width="12" x="115" y="54" />
        </g>
        <defs>
          <linearGradient id="next-gradient" x1="109" x2="144.5" y1="116.5" y2="160.5" gradientUnits="userSpaceOnUse">
            <stop stopColor="white" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    id: "laravel",
    name: "LARAVEL",
    category: "BACKEND",
    experience: "BACKEND & FULLSTACK",
    color: "#FF2D20",
    renderMutedIcon: () => (
      <svg className="w-8 h-8 fill-current text-[var(--fg)] opacity-50" viewBox="0 0 640 640">
        <path d="M568.6 179.8C568.5 179.6 568.4 179.3 568.3 179.1C568.2 178.7 568 178.3 567.8 177.9C567.6 177.7 567.5 177.4 567.3 177.2C567.1 176.9 566.8 176.6 566.6 176.3C566.4 176.1 566.1 175.9 565.8 175.7C565.5 175.5 565.2 175.2 564.9 175L468.6 119.5C467.4 118.8 466 118.4 464.6 118.4C463.2 118.4 461.8 118.8 460.6 119.5L364.3 175C364 175.2 363.7 175.4 363.4 175.7C363.1 175.9 362.9 176.1 362.6 176.3C362.3 176.6 362.1 176.9 361.9 177.2C361.7 177.4 361.5 177.6 361.4 177.9C361.2 178.3 361 178.7 360.9 179.1C360.8 179.3 360.7 179.5 360.6 179.8C360.4 180.5 360.3 181.2 360.3 181.9L360.3 287.1L280.1 333.3L280.1 127.4C280.1 126.7 280 126 279.8 125.3C279.7 125.1 279.6 124.9 279.5 124.6C279.4 124.2 279.2 123.8 279 123.4C278.9 123.1 278.6 122.9 278.5 122.7C278.3 122.4 278 122.1 277.8 121.8C277.6 121.6 277.3 121.4 277 121.2C276.7 121 276.4 120.7 276.1 120.5L179.8 65.1C178.6 64.4 177.2 64 175.8 64C174.4 64 173 64.4 171.8 65.1L75.5 120.5C75.2 120.7 74.9 120.9 74.6 121.2C74.3 121.4 74.1 121.6 73.8 121.8C73.5 122.1 73.3 122.4 73.1 122.7C72.9 123 72.7 123.2 72.5 123.4C72.3 123.8 72.1 124.2 72 124.6C71.9 124.8 71.8 125 71.7 125.3C71.5 126 71.4 126.7 71.4 127.4L71.4 457.1C71.4 458.5 71.8 459.9 72.5 461.1C73.2 462.3 74.2 463.3 75.4 464L268 574.9C268.4 575.1 268.9 575.3 269.3 575.4C269.5 575.5 269.7 575.6 269.9 575.7C271.2 576.1 272.7 576.1 274 575.7C274.2 575.6 274.4 575.5 274.6 575.5C275.1 575.3 275.6 575.2 276 574.9L468.6 464.1C469.8 463.4 470.8 462.4 471.5 461.2C472.2 460 472.6 458.6 472.6 457.2L472.6 351.9L564.8 298.8C566 298.1 567 297.1 567.7 295.8C568.4 294.5 568.8 293.2 568.8 291.8L568.8 182C568.8 181.3 568.7 180.6 568.6 179.9zM175.8 81.3L256 127.4L175.8 173.6L95.6 127.4L175.8 81.2zM264 141.3L264 342.6C230.8 361.7 204.1 377.1 183.8 388.8L183.8 187.5C217 168.4 243.7 153 264 141.3zM264 554.1L87.5 452.5L87.5 141.3C107.8 153 134.6 168.4 167.7 187.5L167.7 402.7C167.7 403 167.8 403.3 167.8 403.6C167.8 404 167.9 404.4 168 404.8C168.1 405.1 168.2 405.4 168.4 405.7C168.5 406 168.7 406.4 168.8 406.7C169 407 169.2 407.2 169.4 407.5C169.6 407.8 169.8 408.1 170.1 408.3C170.3 408.5 170.6 408.7 170.9 408.9C171.2 409.1 171.5 409.4 171.8 409.6L264 461.8L264.1 554.2zM272 447.9L192 402.6C246.7 371.1 305.5 337.3 368.3 301.1L448.4 347.2C419 364 360.2 397.5 272 447.9zM456.5 452.5L280 554.1L280 461.8C381.4 404 440.2 370.4 456.5 361L456.5 452.4zM456.5 333.4C436.2 321.8 409.4 306.4 376.3 287.3L376.3 195.9C396.6 207.6 423.4 223 456.5 242.1L456.5 333.4zM464.5 228.1L384.3 181.9L464.5 135.7L544.7 181.8L464.5 228zM472.5 333.4L472.5 242.1C505.7 223 532.5 207.6 552.8 195.9L552.8 287.3L472.5 333.5z"/>
      </svg>
    ),
    renderColoredIcon: () => (
      <svg className="w-8 h-8 fill-[#FF2D20]" viewBox="0 0 640 640">
        <path d="M568.6 179.8C568.5 179.6 568.4 179.3 568.3 179.1C568.2 178.7 568 178.3 567.8 177.9C567.6 177.7 567.5 177.4 567.3 177.2C567.1 176.9 566.8 176.6 566.6 176.3C566.4 176.1 566.1 175.9 565.8 175.7C565.5 175.5 565.2 175.2 564.9 175L468.6 119.5C467.4 118.8 466 118.4 464.6 118.4C463.2 118.4 461.8 118.8 460.6 119.5L364.3 175C364 175.2 363.7 175.4 363.4 175.7C363.1 175.9 362.9 176.1 362.6 176.3C362.3 176.6 362.1 176.9 361.9 177.2C361.7 177.4 361.5 177.6 361.4 177.9C361.2 178.3 361 178.7 360.9 179.1C360.8 179.3 360.7 179.5 360.6 179.8C360.4 180.5 360.3 181.2 360.3 181.9L360.3 287.1L280.1 333.3L280.1 127.4C280.1 126.7 280 126 279.8 125.3C279.7 125.1 279.6 124.9 279.5 124.6C279.4 124.2 279.2 123.8 279 123.4C278.9 123.1 278.6 122.9 278.5 122.7C278.3 122.4 278 122.1 277.8 121.8C277.6 121.6 277.3 121.4 277 121.2C276.7 121 276.4 120.7 276.1 120.5L179.8 65.1C178.6 64.4 177.2 64 175.8 64C174.4 64 173 64.4 171.8 65.1L75.5 120.5C75.2 120.7 74.9 120.9 74.6 121.2C74.3 121.4 74.1 121.6 73.8 121.8C73.5 122.1 73.3 122.4 73.1 122.7C72.9 123 72.7 123.2 72.5 123.4C72.3 123.8 72.1 124.2 72 124.6C71.9 124.8 71.8 125 71.7 125.3C71.5 126 71.4 126.7 71.4 127.4L71.4 457.1C71.4 458.5 71.8 459.9 72.5 461.1C73.2 462.3 74.2 463.3 75.4 464L268 574.9C268.4 575.1 268.9 575.3 269.3 575.4C269.5 575.5 269.7 575.6 269.9 575.7C271.2 576.1 272.7 576.1 274 575.7C274.2 575.6 274.4 575.5 274.6 575.5C275.1 575.3 275.6 575.2 276 574.9L468.6 464.1C469.8 463.4 470.8 462.4 471.5 461.2C472.2 460 472.6 458.6 472.6 457.2L472.6 351.9L564.8 298.8C566 298.1 567 297.1 567.7 295.8C568.4 294.5 568.8 293.2 568.8 291.8L568.8 182C568.8 181.3 568.7 180.6 568.6 179.9zM175.8 81.3L256 127.4L175.8 173.6L95.6 127.4L175.8 81.2zM264 141.3L264 342.6C230.8 361.7 204.1 377.1 183.8 388.8L183.8 187.5C217 168.4 243.7 153 264 141.3zM264 554.1L87.5 452.5L87.5 141.3C107.8 153 134.6 168.4 167.7 187.5L167.7 402.7C167.7 403 167.8 403.3 167.8 403.6C167.8 404 167.9 404.4 168 404.8C168.1 405.1 168.2 405.4 168.4 405.7C168.5 406 168.7 406.4 168.8 406.7C169 407 169.2 407.2 169.4 407.5C169.6 407.8 169.8 408.1 170.1 408.3C170.3 408.5 170.6 408.7 170.9 408.9C171.2 409.1 171.5 409.4 171.8 409.6L264 461.8L264.1 554.2zM272 447.9L192 402.6C246.7 371.1 305.5 337.3 368.3 301.1L448.4 347.2C419 364 360.2 397.5 272 447.9zM456.5 452.5L280 554.1L280 461.8C381.4 404 440.2 370.4 456.5 361L456.5 452.4zM456.5 333.4C436.2 321.8 409.4 306.4 376.3 287.3L376.3 195.9C396.6 207.6 423.4 223 456.5 242.1L456.5 333.4zM464.5 228.1L384.3 181.9L464.5 135.7L544.7 181.8L464.5 228zM472.5 333.4L472.5 242.1C505.7 223 532.5 207.6 552.8 195.9L552.8 287.3L472.5 333.5z"/>
      </svg>
    ),
  },
  {
    id: "tailwind",
    name: "TAILWIND & SCSS",
    category: "STYLING & UI/UX",
    experience: "RESPONSIVE DESIGN",
    color: "#06B6D4",
    renderMutedIcon: () => (
      <svg className="w-8 h-8 fill-current text-[var(--fg)] opacity-50" viewBox="0 0 24 24">
        <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.336 6.182 14.975 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.336 13.382 8.975 12 6.001 12z" />
      </svg>
    ),
    renderColoredIcon: () => (
      <svg className="w-8 h-8 fill-[#06B6D4]" viewBox="0 0 24 24">
        <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.336 6.182 14.975 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.336 13.382 8.975 12 6.001 12z" />
      </svg>
    ),
  },
  {
    id: "antdesign",
    name: "ANT DESIGN",
    category: "DESIGN SYSTEM",
    experience: "CUSTOM COMPONENT LIBRARY",
    color: "#1677FF",
    renderMutedIcon: () => (
      <svg className="w-8 h-8 fill-current text-[var(--fg)] opacity-50" viewBox="0 0 640 640">
        <path d="M576 320C576 320.9 576 321.8 576 322.7C575.6 359.2 542.4 384 505.9 384L408 384C381.5 384 360 405.5 360 432C360 435.4 360.4 438.7 361 441.9C363.1 452.1 367.5 461.9 371.8 471.8C377.9 485.6 383.9 499.3 383.9 513.8C383.9 545.6 362.3 574.5 330.5 575.8C327 575.9 323.5 576 319.9 576C178.5 576 63.9 461.4 63.9 320C63.9 178.6 178.6 64 320 64C461.4 64 576 178.6 576 320zM192 352C192 334.3 177.7 320 160 320C142.3 320 128 334.3 128 352C128 369.7 142.3 384 160 384C177.7 384 192 369.7 192 352zM192 256C209.7 256 224 241.7 224 224C224 206.3 209.7 192 192 192C174.3 192 160 206.3 160 224C160 241.7 174.3 256 192 256zM352 160C352 142.3 337.7 128 320 128C302.3 128 288 142.3 288 160C288 177.7 302.3 192 320 192C337.7 192 352 177.7 352 160zM448 256C465.7 256 480 241.7 480 224C480 206.3 465.7 192 448 192C430.3 192 416 206.3 416 224C416 241.7 430.3 256 448 256z"/>
      </svg>
    ),
    renderColoredIcon: () => (
      <svg className="w-8 h-8 fill-[#1677FF]" viewBox="0 0 640 640">
        <path d="M576 320C576 320.9 576 321.8 576 322.7C575.6 359.2 542.4 384 505.9 384L408 384C381.5 384 360 405.5 360 432C360 435.4 360.4 438.7 361 441.9C363.1 452.1 367.5 461.9 371.8 471.8C377.9 485.6 383.9 499.3 383.9 513.8C383.9 545.6 362.3 574.5 330.5 575.8C327 575.9 323.5 576 319.9 576C178.5 576 63.9 461.4 63.9 320C63.9 178.6 178.6 64 320 64C461.4 64 576 178.6 576 320zM192 352C192 334.3 177.7 320 160 320C142.3 320 128 334.3 128 352C128 369.7 142.3 384 160 384C177.7 384 192 369.7 192 352zM192 256C209.7 256 224 241.7 224 224C224 206.3 209.7 192 192 192C174.3 192 160 206.3 160 224C160 241.7 174.3 256 192 256zM352 160C352 142.3 337.7 128 320 128C302.3 128 288 142.3 288 160C288 177.7 302.3 192 320 192C337.7 192 352 177.7 352 160zM448 256C465.7 256 480 241.7 480 224C480 206.3 465.7 192 448 192C430.3 192 416 206.3 416 224C416 241.7 430.3 256 448 256z"/>
      </svg>
    ),
  },
  {
    id: "git",
    name: "GIT & CI/CD",
    category: "DEVOPS & TOOLS",
    experience: "AUTOMATED DEPLOYMENTS",
    color: "#F05032",
    renderMutedIcon: () => (
      <svg className="w-8 h-8 fill-current text-[var(--fg)] opacity-50" viewBox="0 0 640 640">
        <path d="M535.6 300.1L340 104.5C334.6 99 327.2 96 319.6 96C312 96 304.6 99 299.2 104.4L258.5 145L310 196.5C337.1 187.4 362.7 213.3 353.4 240.2L403.1 289.9C437.3 278.1 464.3 320.9 438.6 346.6C412.1 373.1 368.4 343.7 382.6 309.3L336.3 263L336.3 384.9C361.6 397.4 358.6 426.7 345.4 439.9C339 446.3 330.2 450 321.1 450C312 450 303.3 446.4 296.8 439.9C279.2 422.3 285.7 393 308 383.9L308 260.9C287.2 252.4 283.4 230.2 289.4 215.9L238.6 165L104.5 299.1C99 304.6 96 311.9 96 319.5C96 327.1 99 334.5 104.5 339.9L300.1 535.6C305.5 541 312.8 544 320.5 544C328.2 544 335.5 541 340.9 535.6L535.6 340.9C541 335.5 544 328.1 544 320.5C544 312.9 541 305.5 535.6 300.1z"/>
      </svg>
    ),
    renderColoredIcon: () => (
      <svg className="w-8 h-8 fill-[#F05032]" viewBox="0 0 640 640">
        <path d="M535.6 300.1L340 104.5C334.6 99 327.2 96 319.6 96C312 96 304.6 99 299.2 104.4L258.5 145L310 196.5C337.1 187.4 362.7 213.3 353.4 240.2L403.1 289.9C437.3 278.1 464.3 320.9 438.6 346.6C412.1 373.1 368.4 343.7 382.6 309.3L336.3 263L336.3 384.9C361.6 397.4 358.6 426.7 345.4 439.9C339 446.3 330.2 450 321.1 450C312 450 303.3 446.4 296.8 439.9C279.2 422.3 285.7 393 308 383.9L308 260.9C287.2 252.4 283.4 230.2 289.4 215.9L238.6 165L104.5 299.1C99 304.6 96 311.9 96 319.5C96 327.1 99 334.5 104.5 339.9L300.1 535.6C305.5 541 312.8 544 320.5 544C328.2 544 335.5 541 340.9 535.6L535.6 340.9C541 335.5 544 328.1 544 320.5C544 312.9 541 305.5 535.6 300.1z"/>
      </svg>
    ),
  },
  {
    id: "docker",
    name: "DOCKER",
    category: "DEVOPS & TOOLS",
    experience: "PRODUCTION ENVIRONMENTS",
    color: "#2496ED",
    renderMutedIcon: () => (
      <svg className="w-8 h-8 fill-current text-[var(--fg)] opacity-50" viewBox="0 0 640 640">
        <path d="M349.9 300.3L283.8 300.3L283.8 240.9L349.9 240.9L349.9 300.3zM349.9 96L283.8 96L283.8 156.7L349.9 156.7L349.9 96zM428.1 240.8L362 240.8L362 300.2L428.1 300.2L428.1 240.8zM271.8 168.7L205.7 168.7L205.7 228.8L271.8 228.8L271.8 168.7zM349.9 168.7L283.8 168.7L283.8 228.8L349.9 228.8L349.9 168.7zM626.7 268.7C612.3 259 579.1 255.5 553.6 260.3C550.3 236.3 536.9 215.4 512.5 196.6L498.5 187.3L489.2 201.3C470.8 229.1 465.8 274.9 485.5 305.1C476.8 309.8 459.7 316.2 437.1 315.8L2.4 315.8C-6.3 366.6 8.2 432.6 46.4 477.9C83.5 521.8 139.1 544.1 211.8 544.1C369.2 544.1 485.7 471.6 540.2 339.9C561.6 340.3 607.8 340 631.5 294.7C633 292.2 638.1 281.5 640 277.6L626.7 268.7zM115.6 240.8L49.6 240.8L49.6 300.2L115.7 300.2L115.7 240.8L115.6 240.8zM193.7 240.8L127.6 240.8L127.6 300.2L193.7 300.2L193.7 240.8zM271.8 240.8L205.7 240.8L205.7 300.2L271.8 300.2L271.8 240.8zM193.7 168.7L127.6 168.7L127.6 228.8L193.7 228.8L193.7 168.7z"/>
      </svg>
    ),
    renderColoredIcon: () => (
      <svg className="w-8 h-8 fill-[#2496ED]" viewBox="0 0 640 640">
        <path d="M349.9 300.3L283.8 300.3L283.8 240.9L349.9 240.9L349.9 300.3zM349.9 96L283.8 96L283.8 156.7L349.9 156.7L349.9 96zM428.1 240.8L362 240.8L362 300.2L428.1 300.2L428.1 240.8zM271.8 168.7L205.7 168.7L205.7 228.8L271.8 228.8L271.8 168.7zM349.9 168.7L283.8 168.7L283.8 228.8L349.9 228.8L349.9 168.7zM626.7 268.7C612.3 259 579.1 255.5 553.6 260.3C550.3 236.3 536.9 215.4 512.5 196.6L498.5 187.3L489.2 201.3C470.8 229.1 465.8 274.9 485.5 305.1C476.8 309.8 459.7 316.2 437.1 315.8L2.4 315.8C-6.3 366.6 8.2 432.6 46.4 477.9C83.5 521.8 139.1 544.1 211.8 544.1C369.2 544.1 485.7 471.6 540.2 339.9C561.6 340.3 607.8 340 631.5 294.7C633 292.2 638.1 281.5 640 277.6L626.7 268.7zM115.6 240.8L49.6 240.8L49.6 300.2L115.7 300.2L115.7 240.8L115.6 240.8zM193.7 240.8L127.6 240.8L127.6 300.2L193.7 300.2L193.7 240.8zM271.8 240.8L205.7 240.8L205.7 300.2L271.8 300.2L271.8 240.8zM193.7 168.7L127.6 168.7L127.6 228.8L193.7 228.8L193.7 168.7z"/>
      </svg>
    ),
  },
];

export function StatsTools() {
  const sectionRef = useRef<HTMLElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const section = sectionRef.current;
    const grid = gridRef.current;
    if (!wrapper || !section || !grid) return;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set(wrapper, {
          "--fg": "#0a0a0a",
          "--border-color": "rgba(10, 10, 10, 0.18)",
          "--card-bg": "rgba(0, 0, 0, 0.07)",
          "--card-border": "rgba(10, 10, 10, 0.2)",
          "--dim": "rgba(10, 10, 10, 0.72)",
          "--badge-bg": "rgba(0, 0, 0, 0.08)",
        });
      } else {
        gsap.fromTo(
          wrapper,
          {
            "--fg": "#ffffff",
            "--border-color": "rgba(255, 255, 255, 0.16)",
            "--card-bg": "rgba(10, 10, 10, 0.8)",
            "--card-border": "rgba(255, 255, 255, 0.16)",
            "--dim": "rgba(255, 255, 255, 0.65)",
            "--badge-bg": "rgba(255, 255, 255, 0.08)",
          },
          {
            "--fg": "#0a0a0a",
            "--border-color": "rgba(10, 10, 10, 0.18)",
            "--card-bg": "rgba(0, 0, 0, 0.07)",
            "--card-border": "rgba(10, 10, 10, 0.2)",
            "--dim": "rgba(10, 10, 10, 0.72)",
            "--badge-bg": "rgba(0, 0, 0, 0.08)",
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 70%",
              end: "top 20%",
              scrub: true,
            },
          }
        );
      }

      const cardElements = grid.querySelectorAll<HTMLElement>(".stat-card-item");

      if (prefersReducedMotion) {
        gsap.set(cardElements, { x: 0, opacity: 1 });
      } else {
        cardElements.forEach((card, idx) => {
          const xOffset = idx % 2 === 0 ? -40 : 40;
          gsap.set(card, { x: xOffset, opacity: 0 });
        });

        ScrollTrigger.create({
          trigger: grid,
          start: "top 80%",
          once: true,
          onEnter: () => {
            gsap.to(cardElements, {
              x: 0,
              opacity: 1,
              duration: 0.85,
              stagger: 0.08,
              ease: "power3.out",
            });
          },
        });
      }
    }, wrapperRef);

    return () => {
      ctx.revert();
    };
  }, [prefersReducedMotion]);

  return (
    <div
      ref={wrapperRef}
      className="w-full relative transition-colors duration-150 overflow-hidden"
      style={{
        backgroundColor: "#0a0a0a",
        color: "var(--fg, #ffffff)",
        ["--fg" as string]: "#ffffff",
        ["--border-color" as string]: "rgba(255, 255, 255, 0.16)",
        ["--card-bg" as string]: "rgba(10, 10, 10, 0.8)",
        ["--card-border" as string]: "rgba(255, 255, 255, 0.16)",
        ["--dim" as string]: "rgba(255, 255, 255, 0.72)",
        ["--badge-bg" as string]: "rgba(255, 255, 255, 0.08)",
      }}
    >
      <PixelMosaicCanvas triggerRef={sectionRef} />

      <section
        ref={sectionRef}
        id="stats-tools"
        aria-labelledby="stats-tools-title"
        className="relative z-10 min-h-screen w-full flex flex-col justify-between p-6 sm:p-12 lg:p-16 border-b border-[var(--border-color)]"
      >
        <div className="flex items-center justify-between text-xs uppercase tracking-widest font-hud border-b border-[var(--border-color)] pb-4 mb-8">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 bg-current" />
            <h2 id="stats-tools-title" className="font-semibold text-xs tracking-widest uppercase">
              [ 02 // TECH STACK &amp; EXPERIENCE ]
            </h2>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-[var(--dim)]">
            <span>FRONTEND &amp; FULLSTACK</span>
            <span>|</span>
            <span>DEVOPS &amp; UI/UX</span>
          </div>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 my-auto py-6"
        >
          <div
            className="stat-card-item group relative p-[1px] transition-transform duration-300 hover:-translate-y-1 shadow-lg"
            style={{
              clipPath: "polygon(0 20px, 20px 0, 100% 0, 100% 100%, 0 100%)",
              backgroundColor: "var(--card-border)",
            }}
          >
            <div
              className="h-full w-full p-6 sm:p-8 flex flex-col justify-between min-h-[220px]"
              style={{
                clipPath: "polygon(0 19px, 19px 0, 100% 0, 100% 100%, 0 100%)",
                backgroundColor: "var(--card-bg)",
              }}
            >
              <div className="flex items-center justify-between">
                <span className="font-hud text-[11px] uppercase tracking-widest text-[var(--dim)]">
                  [ 01 // PRODUCTION ]
                </span>
                <span className="text-[10px] font-hud px-2 py-0.5 rounded-none border border-[var(--border-color)] bg-[var(--badge-bg)] text-[var(--fg)]">
                  ENTERPRISE
                </span>
              </div>

              <div className="my-auto py-4">
                <div className="font-display text-6xl sm:text-7xl font-bold tracking-tight text-[var(--fg)]">
                  <RollingNumber value={10} suffix="+" />
                </div>
              </div>

              <div>
                <h3 className="font-hud text-sm font-semibold uppercase tracking-wider text-[var(--fg)]">
                  ENTERPRISE DOMAINS
                </h3>
                <p className="font-hud text-[11px] text-[var(--dim)] mt-1">
                  BANKING, BSMR, RECONCILIATION, CMS, HR &amp; Etc.
                </p>
              </div>
            </div>
          </div>

          <div
            className="stat-card-item group relative p-[1px] transition-transform duration-300 hover:-translate-y-1 shadow-xl"
            style={{
              clipPath: "polygon(0 20px, 20px 0, 100% 0, 100% 100%, 0 100%)",
              backgroundColor: "var(--purple)",
            }}
          >
            <div
              className="h-full w-full p-6 sm:p-8 flex flex-col justify-between min-h-[220px] bg-[var(--purple)] text-white shadow-xl"
              style={{
                clipPath: "polygon(0 19px, 19px 0, 100% 0, 100% 100%, 0 100%)",
              }}
            >
              <div className="flex items-center justify-between">
                <span className="font-hud text-[11px] uppercase tracking-widest text-white/85">
                  [ 02 // TENURE ]
                </span>
                <span className="text-[10px] font-hud px-2 py-0.5 rounded-none border border-white/30 bg-white/10 text-white font-medium">
                  VERIFIED CV
                </span>
              </div>

              <div className="my-auto py-4">
                <div className="font-display text-6xl sm:text-7xl font-bold tracking-tight text-white">
                  <RollingNumber value={5} suffix="+" />
                </div>
              </div>

              <div>
                <h3 className="font-hud text-sm font-semibold uppercase tracking-wider text-white">
                  YEARS OF EXPERIENCE
                </h3>
                <p className="font-hud text-[11px] text-white/85 mt-1">
                  FRONTEND &amp; FULLSTACK // 2021 - PRESENT
                </p>
              </div>
            </div>
          </div>

          {TOOLS.map((tool, idx) => (
            <div
              key={tool.id}
              className="stat-card-item group relative p-[1px] transition-transform duration-300 hover:-translate-y-1 cursor-default shadow-lg"
              style={{
                clipPath: "polygon(0 20px, 20px 0, 100% 0, 100% 100%, 0 100%)",
                backgroundColor: "var(--card-border)",
              }}
            >
              <div
                className="h-full w-full p-6 sm:p-8 flex flex-col justify-between min-h-[220px]"
                style={{
                  clipPath: "polygon(0 19px, 19px 0, 100% 0, 100% 100%, 0 100%)",
                  backgroundColor: "var(--card-bg)",
                }}
              >
                <div className="flex items-start justify-between">
                  <span className="font-hud text-[11px] uppercase tracking-widest text-[var(--dim)]">
                    {`[ 0${idx + 3} // STACK ]`}
                  </span>

                  <div className="relative w-8 h-8 flex items-center justify-center">
                    <div className="absolute inset-0 flex items-center justify-center transition-opacity duration-300 opacity-100 group-hover:opacity-0 pointer-events-none">
                      {tool.renderMutedIcon()}
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center transition-all duration-300 opacity-0 group-hover:opacity-100 group-hover:scale-110 pointer-events-none">
                      {tool.renderColoredIcon()}
                    </div>
                  </div>
                </div>

                <div className="my-auto py-2">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[var(--fg)] group-hover:tracking-normal transition-all">
                    {tool.name}
                  </h3>
                  <div className="font-hud text-[11px] uppercase tracking-wider text-[var(--dim)] mt-1">
                    {tool.category}
                  </div>
                </div>

                <div className="pt-2 border-t border-[var(--border-color)] flex items-center justify-between text-[10px] font-hud text-[var(--dim)]">
                  <span>{tool.experience}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default StatsTools;