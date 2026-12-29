<script>
	import { onMount, tick } from 'svelte';
	import { storeNotice, stores } from '$lib/site.js';

	const storageKey = 'finostyl-notice-thyssou-17-v2';
	const maps = stores[0]?.maps;

	let dialog = $state(null);
	let open = $state(false);

	function lockScroll(locked) {
		document.documentElement.classList.toggle('notice-open', locked);
	}

	function dismiss() {
		open = false;
		lockScroll(false);
		try {
			sessionStorage.setItem(storageKey, '1');
		} catch {
			/* private mode */
		}
		if (dialog?.open) dialog.close();
	}

	onMount(() => {
		let dismissed = false;
		try {
			dismissed = sessionStorage.getItem(storageKey) === '1';
		} catch {
			dismissed = false;
		}
		if (dismissed) return;

		let cancelled = false;
		(async () => {
			await tick();
			if (cancelled || !dialog) return;
			open = true;
			lockScroll(true);
			if (!dialog.open) dialog.showModal();
		})();

		return () => {
			cancelled = true;
			lockScroll(false);
		};
	});
</script>

<dialog
	class="store-notice"
	bind:this={dialog}
	aria-labelledby="store-notice-title"
	onclose={dismiss}
	oncancel={(event) => {
		event.preventDefault();
		dismiss();
	}}
>
	<div class="store-notice-card">
		<button class="store-notice-close" type="button" aria-label="Κλείσιμο ενημέρωσης" onclick={dismiss}>
			<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true">
				<path d="M6 6l12 12M18 6 6 18"></path>
			</svg>
		</button>

		<div class="store-notice-body">
			<p class="kicker">{storeNotice.kicker}</p>
			<h2 id="store-notice-title">{storeNotice.title}</h2>
			<p class="store-notice-intro">{storeNotice.intro}</p>
			<p class="store-notice-copy">{storeNotice.service}</p>

			<div class="store-notice-delivery">
				<p class="store-notice-delivery-title">{storeNotice.deliveryTitle}</p>
				<p>
					{storeNotice.delivery}
				</p>
			</div>

			<ul class="store-notice-details">
				<li>
					<span>{storeNotice.addressLabel}</span>
					{#if maps}
						<a href={maps} target="_blank" rel="noopener noreferrer">{storeNotice.address}</a>
					{:else}
						<strong>{storeNotice.address}</strong>
					{/if}
				</li>
				<li>
					<span>{storeNotice.phoneLabel}</span>
					<p class="store-notice-phones">
						{#each storeNotice.phones as phone, index}
							{#if index > 0}<span aria-hidden="true"> · </span>{/if}
							<a href="tel:{phone.tel}">{phone.display}</a>
						{/each}
					</p>
				</li>
			</ul>

			<p class="store-notice-thanks">{storeNotice.thanks}</p>
		</div>

		<div class="store-notice-actions">
			<a class="btn btn-orange" href="tel:{storeNotice.phoneTel}">{storeNotice.callLabel}</a>
			<button class="btn btn-navy" type="button" onclick={dismiss}>{storeNotice.dismissLabel}</button>
		</div>
	</div>
</dialog>
