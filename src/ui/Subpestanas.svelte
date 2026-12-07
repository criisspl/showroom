<script lang="ts" generics="T extends string">
  // Subpestañas de una pantalla: un grupo de opciones, una sola marcada.
  interface Props {
    nombre: string;
    id: string;
    items: [T, string][];
    actual: T;
    elige: (v: T) => void;
  }
  const { nombre, id, items, actual, elige }: Props = $props();
</script>

<div class="opts-r a-modo h-sub" {id} role="radiogroup" aria-label={nombre}>
  {#each items as [v, texto] (v)}
    <label>
      <input
        type="radio"
        name={id}
        value={v}
        id={id + "-" + v}
        checked={actual === v}
        onchange={() => elige(v)}
      /><span>{texto}</span>
    </label>
  {/each}
</div>
