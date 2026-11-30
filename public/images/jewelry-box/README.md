# Optional replacement assets for the scroll-driven jewelry box.
#
# The box currently ships as a drawn (CSS + inline SVG) object so nothing 404s.
# To swap in photography:
#
#   box-base.webp      the box body / top surface, straight-on or slightly above
#   box-lid.webp       the lid exterior, same footprint as the base
#   box-interior.webp  the velvet cavity and its contents
#   clasp.webp         the clasp, if you want a separate element
#   shadow.webp        a baked contact shadow
#
# Then set the paths in the `assets` object of src/data/jewelryBox.ts, e.g.
#   assets: { base: '/images/jewelry-box/box-base.webp', lid: '/images/jewelry-box/box-lid.webp', ... }
#
# Layers left null keep the drawn version. See README section 15.
