import { SITE } from '../../constants/site'

const ContactPage = () => (
  <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
    <h1 className="font-display text-4xl text-ink sm:text-5xl">Talk to a person</h1>
    <p className="mt-4 max-w-xl text-lg leading-relaxed text-mute">
      Questions about a booking, a payment, or listing your own coach service? Write or call and we will reply the same day.
    </p>

    <div className="mt-12 grid gap-10 md:grid-cols-2">
      <div className="space-y-8">
        <div>
          <p className="text-sm text-mute">Email</p>
          <a href={`mailto:${SITE.email}`} className="mt-1 block font-display text-2xl text-ink hover:text-primary">
            {SITE.email}
          </a>
        </div>
        <div>
          <p className="text-sm text-mute">Phone</p>
          <a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className="mt-1 block font-display text-2xl text-ink hover:text-primary">
            {SITE.phone}
          </a>
          <p className="mt-1 text-sm text-mute">{SITE.hours}</p>
        </div>
        <div>
          <p className="text-sm text-mute">Office</p>
          <p className="mt-1 font-display text-2xl text-ink">{SITE.address}</p>
        </div>
      </div>

      <div className="rounded-md border border-line bg-ticket p-7">
        <h2 className="font-display text-2xl text-ink">For coach operators</h2>
        <p className="mt-3 leading-relaxed text-mute">
          To be listed we need a copy of your transport licence, your route permits, and the registration details of the coaches you want to sell seats on.
        </p>
        <p className="mt-3 leading-relaxed text-mute">
          Email us with those and your head office address. Once checked, you get an account to add your departures and photos of your coaches.
        </p>
      </div>
    </div>
  </div>
)

export default ContactPage
