# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: UI\HomeTest.spec.ts >> Automation Exercise - Home Page Test Suite >> TC14 - Verify Navigation to Test Cases Page
- Location: tests\UI\HomeTest.spec.ts:144:5

# Error details

```
Error: locator.click: Error: strict mode violation: getByRole('link', { name: 'Test Cases' }) resolved to 2 elements:
    1) <a href="/test_cases">…</a> aka getByRole('link', { name: ' Test Cases' })
    2) <a href="/test_cases" class="test_cases_list">…</a> aka getByRole('link', { name: 'Test Cases', exact: true })

Call log:
  - waiting for getByRole('link', { name: 'Test Cases' })

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e5]:
      - link [ref=e8] [cursor=pointer]:
        - /url: /
        - img "Website for automation practice" [ref=e9]
      - list [ref=e12]:
        - listitem [ref=e13]:
          - link " Home" [ref=e14] [cursor=pointer]:
            - /url: /
            - generic [ref=e15]: 
            - text: Home
        - listitem [ref=e16]:
          - link " Products" [ref=e17] [cursor=pointer]:
            - /url: /products
            - generic [ref=e18]: 
            - text: Products
        - listitem [ref=e19]:
          - link " Cart" [ref=e20] [cursor=pointer]:
            - /url: /view_cart
            - generic [ref=e21]: 
            - text: Cart
        - listitem [ref=e22]:
          - link " Signup / Login" [ref=e23] [cursor=pointer]:
            - /url: /login
            - generic [ref=e24]: 
            - text: Signup / Login
        - listitem [ref=e25]:
          - link " Test Cases" [ref=e26] [cursor=pointer]:
            - /url: /test_cases
            - generic [ref=e27]: 
            - text: Test Cases
        - listitem [ref=e28]:
          - link " API Testing" [ref=e29] [cursor=pointer]:
            - /url: /api_list
            - generic [ref=e30]: 
            - text: API Testing
        - listitem [ref=e31]:
          - link " Video Tutorials" [ref=e32] [cursor=pointer]:
            - /url: https://www.youtube.com/c/AutomationExercise
            - generic [ref=e33]: 
            - text: Video Tutorials
        - listitem [ref=e34]:
          - link " Contact us" [ref=e35] [cursor=pointer]:
            - /url: /contact_us
            - generic [ref=e36]: 
            - text: Contact us
  - generic [ref=e41]:
    - list [ref=e42]:
      - listitem [ref=e43] [cursor=pointer]
      - listitem [ref=e44] [cursor=pointer]
      - listitem [ref=e45] [cursor=pointer]
    - generic [ref=e46]:
      - generic:
        - generic [ref=e47]:
          - heading "AutomationExercise" [level=1] [ref=e48]
          - heading "Full-Fledged practice website for Automation Engineers" [level=2] [ref=e49]
          - paragraph [ref=e50]:
            - text: All QA engineers can use this website for automation practice and API testing either they are at beginner or advance level. This is for everybody to help them brush up their automation skills.
            - link "API Testing tutorials" [ref=e51] [cursor=pointer]
          - link [ref=e55] [cursor=pointer]:
            - /url: /test_cases
            - button "Test Cases" [ref=e56]
          - link [ref=e57] [cursor=pointer]:
            - /url: /api_list
            - button "APIs list for practice" [ref=e58]
        - img "demo website for practice" [ref=e60]
    - link "" [ref=e61] [cursor=pointer]:
      - /url: "#slider-carousel"
    - link "" [ref=e63] [cursor=pointer]:
      - /url: "#slider-carousel"
  - generic [ref=e67]:
    - generic [ref=e69]:
      - heading "Category" [level=2] [ref=e70]
      - generic [ref=e71]:
        - heading [level=4] [ref=e74]:
          - link " Women" [ref=e75] [cursor=pointer]:
            - /url: "#Women"
            - generic [ref=e76]: 
            - text: Women
        - heading [level=4] [ref=e80]:
          - link " Men" [ref=e81] [cursor=pointer]:
            - /url: "#Men"
            - generic [ref=e82]: 
            - text: Men
        - heading [level=4] [ref=e86]:
          - link " Kids" [ref=e87] [cursor=pointer]:
            - /url: "#Kids"
            - generic [ref=e88]: 
            - text: Kids
      - insertion [ref=e91]:
        - iframe [ref=e93]
      - generic [ref=e94]:
        - heading "Brands" [level=2] [ref=e95]
        - list [ref=e97]:
          - listitem [ref=e98]:
            - link "(6) Polo" [ref=e99] [cursor=pointer]:
              - /url: /brand_products/Polo
              - generic [ref=e100]: (6)
              - text: Polo
          - listitem [ref=e101]:
            - link "(5) H&M" [ref=e102] [cursor=pointer]:
              - /url: /brand_products/H&M
              - generic [ref=e103]: (5)
              - text: H&M
          - listitem [ref=e104]:
            - link "(5) Madame" [ref=e105] [cursor=pointer]:
              - /url: /brand_products/Madame
              - generic [ref=e106]: (5)
              - text: Madame
          - listitem [ref=e107]:
            - link "(3) Mast & Harbour" [ref=e108] [cursor=pointer]:
              - /url: /brand_products/Mast & Harbour
              - generic [ref=e109]: (3)
              - text: Mast & Harbour
          - listitem [ref=e110]:
            - link "(4) Babyhug" [ref=e111] [cursor=pointer]:
              - /url: /brand_products/Babyhug
              - generic [ref=e112]: (4)
              - text: Babyhug
          - listitem [ref=e113]:
            - link "(3) Allen Solly Junior" [ref=e114] [cursor=pointer]:
              - /url: /brand_products/Allen Solly Junior
              - generic [ref=e115]: (3)
              - text: Allen Solly Junior
          - listitem [ref=e116]:
            - link "(3) Kookie Kids" [ref=e117] [cursor=pointer]:
              - /url: /brand_products/Kookie Kids
              - generic [ref=e118]: (3)
              - text: Kookie Kids
          - listitem [ref=e119]:
            - link "(5) Biba" [ref=e120] [cursor=pointer]:
              - /url: /brand_products/Biba
              - generic [ref=e121]: (5)
              - text: Biba
    - generic [ref=e122]:
      - generic [ref=e123]:
        - heading "Features Items" [level=2] [ref=e124]
        - generic [ref=e126]:
          - generic [ref=e127]:
            - generic [ref=e128]:
              - img "ecommerce website products" [ref=e129]
              - heading "Rs. 500" [level=2] [ref=e130]
              - paragraph [ref=e131]: Blue Top
              - generic [ref=e132] [cursor=pointer]:
                - generic [ref=e133]: 
                - text: Add to cart
            - generic [ref=e134]:
              - heading "Rs. 500" [level=2] [ref=e135]
              - paragraph [ref=e136]: Blue Top
              - generic [ref=e137] [cursor=pointer]:
                - generic [ref=e138]: 
                - text: Add to cart
          - list [ref=e140]:
            - listitem [ref=e141]:
              - link " View Product" [ref=e142] [cursor=pointer]:
                - /url: /product_details/1
                - generic [ref=e143]: 
                - text: View Product
        - generic [ref=e145]:
          - generic [ref=e146]:
            - generic [ref=e147]:
              - img "ecommerce website products" [ref=e148]
              - heading "Rs. 400" [level=2] [ref=e149]
              - paragraph [ref=e150]:
                - text: Men
                - link "Tshirt" [ref=e151] [cursor=pointer]:
                  - /url: "#"
              - generic [ref=e154] [cursor=pointer]:
                - generic [ref=e155]: 
                - text: Add to cart
            - generic [ref=e156]:
              - heading "Rs. 400" [level=2] [ref=e157]
              - paragraph [ref=e158]: Men Tshirt
              - generic [ref=e159] [cursor=pointer]:
                - generic [ref=e160]: 
                - text: Add to cart
          - list [ref=e162]:
            - listitem [ref=e163]:
              - link " View Product" [ref=e164] [cursor=pointer]:
                - /url: /product_details/2
                - generic [ref=e165]: 
                - text: View Product
        - generic [ref=e167]:
          - generic [ref=e168]:
            - generic [ref=e169]:
              - img "ecommerce website products" [ref=e170]
              - heading "Rs. 1000" [level=2] [ref=e171]
              - paragraph [ref=e172]:
                - text: Sleeveless Dress
                - link "Dress designs" [ref=e173] [cursor=pointer]
              - generic [ref=e177] [cursor=pointer]:
                - generic [ref=e178]: 
                - text: Add to cart
            - generic [ref=e179]:
              - heading "Rs. 1000" [level=2] [ref=e180]
              - paragraph [ref=e181]: Sleeveless Dress
              - generic [ref=e182] [cursor=pointer]:
                - generic [ref=e183]: 
                - text: Add to cart
          - list [ref=e185]:
            - listitem [ref=e186]:
              - link " View Product" [ref=e187] [cursor=pointer]:
                - /url: /product_details/3
                - generic [ref=e188]: 
                - text: View Product
        - generic [ref=e190]:
          - generic [ref=e191]:
            - generic [ref=e192]:
              - img "ecommerce website products" [ref=e193]
              - heading "Rs. 1500" [level=2] [ref=e194]
              - paragraph [ref=e195]: Stylish Dress
              - generic [ref=e196] [cursor=pointer]:
                - generic [ref=e197]: 
                - text: Add to cart
            - generic [ref=e198]:
              - heading "Rs. 1500" [level=2] [ref=e199]
              - paragraph [ref=e200]: Stylish Dress
              - generic [ref=e201] [cursor=pointer]:
                - generic [ref=e202]: 
                - text: Add to cart
          - list [ref=e204]:
            - listitem [ref=e205]:
              - link " View Product" [ref=e206] [cursor=pointer]:
                - /url: /product_details/4
                - generic [ref=e207]: 
                - text: View Product
        - generic [ref=e209]:
          - generic [ref=e210]:
            - generic [ref=e211]:
              - img "ecommerce website products" [ref=e212]
              - heading "Rs. 600" [level=2] [ref=e213]
              - paragraph [ref=e214]: Winter Top
              - generic [ref=e215] [cursor=pointer]:
                - generic [ref=e216]: 
                - text: Add to cart
            - generic [ref=e217]:
              - heading "Rs. 600" [level=2] [ref=e218]
              - paragraph [ref=e219]: Winter Top
              - generic [ref=e220] [cursor=pointer]:
                - generic [ref=e221]: 
                - text: Add to cart
          - list [ref=e223]:
            - listitem [ref=e224]:
              - link " View Product" [ref=e225] [cursor=pointer]:
                - /url: /product_details/5
                - generic [ref=e226]: 
                - text: View Product
        - generic [ref=e228]:
          - generic [ref=e229]:
            - generic [ref=e230]:
              - img "ecommerce website products" [ref=e231]
              - heading "Rs. 400" [level=2] [ref=e232]
              - paragraph [ref=e233]: Summer White Top
              - generic [ref=e234] [cursor=pointer]:
                - generic [ref=e235]: 
                - text: Add to cart
            - generic [ref=e236]:
              - heading "Rs. 400" [level=2] [ref=e237]
              - paragraph [ref=e238]: Summer White Top
              - generic [ref=e239] [cursor=pointer]:
                - generic [ref=e240]: 
                - text: Add to cart
          - list [ref=e242]:
            - listitem [ref=e243]:
              - link " View Product" [ref=e244] [cursor=pointer]:
                - /url: /product_details/6
                - generic [ref=e245]: 
                - text: View Product
        - generic [ref=e247]:
          - generic [ref=e248]:
            - generic [ref=e249]:
              - img "ecommerce website products" [ref=e250]
              - heading "Rs. 1000" [level=2] [ref=e251]
              - paragraph [ref=e252]: Madame Top For Women
              - generic [ref=e253] [cursor=pointer]:
                - generic [ref=e254]: 
                - text: Add to cart
            - generic [ref=e255]:
              - heading "Rs. 1000" [level=2] [ref=e256]
              - paragraph [ref=e257]: Madame Top For Women
              - generic [ref=e258] [cursor=pointer]:
                - generic [ref=e259]: 
                - text: Add to cart
          - list [ref=e261]:
            - listitem [ref=e262]:
              - link " View Product" [ref=e263] [cursor=pointer]:
                - /url: /product_details/7
                - generic [ref=e264]: 
                - text: View Product
        - generic [ref=e266]:
          - generic [ref=e267]:
            - generic [ref=e268]:
              - img "ecommerce website products"
              - heading "Rs. 700" [level=2] [ref=e269]
              - paragraph [ref=e270]: Fancy Green Top
              - generic [ref=e271] [cursor=pointer]:
                - generic [ref=e272]: 
                - text: Add to cart
            - generic [ref=e273]:
              - heading "Rs. 700" [level=2] [ref=e274]
              - paragraph [ref=e275]: Fancy Green Top
              - generic [ref=e276] [cursor=pointer]:
                - generic [ref=e277]: 
                - text: Add to cart
          - list [ref=e279]:
            - listitem [ref=e280]:
              - link " View Product" [ref=e281] [cursor=pointer]:
                - /url: /product_details/8
                - generic [ref=e282]: 
                - text: View Product
        - generic [ref=e284]:
          - generic [ref=e285]:
            - generic [ref=e286]:
              - img "ecommerce website products"
              - heading "Rs. 499" [level=2] [ref=e287]
              - paragraph [ref=e288]: Sleeves Printed Top - White
              - generic [ref=e289] [cursor=pointer]:
                - generic [ref=e290]: 
                - text: Add to cart
            - generic [ref=e291]:
              - heading "Rs. 499" [level=2] [ref=e292]
              - paragraph [ref=e293]: Sleeves Printed Top - White
              - generic [ref=e294] [cursor=pointer]:
                - generic [ref=e295]: 
                - text: Add to cart
          - list [ref=e297]:
            - listitem [ref=e298]:
              - link " View Product" [ref=e299] [cursor=pointer]:
                - /url: /product_details/11
                - generic [ref=e300]: 
                - text: View Product
        - generic [ref=e302]:
          - generic [ref=e303]:
            - generic [ref=e304]:
              - img "ecommerce website products"
              - heading "Rs. 359" [level=2] [ref=e305]
              - paragraph [ref=e306]: Half Sleeves Top Schiffli Detailing - Pink
              - generic [ref=e307] [cursor=pointer]:
                - generic [ref=e308]: 
                - text: Add to cart
            - generic [ref=e309]:
              - heading "Rs. 359" [level=2] [ref=e310]
              - paragraph [ref=e311]: Half Sleeves Top Schiffli Detailing - Pink
              - generic [ref=e312] [cursor=pointer]:
                - generic [ref=e313]: 
                - text: Add to cart
          - list [ref=e315]:
            - listitem [ref=e316]:
              - link " View Product" [ref=e317] [cursor=pointer]:
                - /url: /product_details/12
                - generic [ref=e318]: 
                - text: View Product
        - generic [ref=e320]:
          - generic [ref=e321]:
            - generic [ref=e322]:
              - img "ecommerce website products"
              - heading "Rs. 278" [level=2] [ref=e323]
              - paragraph [ref=e324]: Frozen Tops For Kids
              - generic [ref=e325] [cursor=pointer]:
                - generic [ref=e326]: 
                - text: Add to cart
            - generic [ref=e327]:
              - heading "Rs. 278" [level=2] [ref=e328]
              - paragraph [ref=e329]: Frozen Tops For Kids
              - generic [ref=e330] [cursor=pointer]:
                - generic [ref=e331]: 
                - text: Add to cart
          - list [ref=e333]:
            - listitem [ref=e334]:
              - link " View Product" [ref=e335] [cursor=pointer]:
                - /url: /product_details/13
                - generic [ref=e336]: 
                - text: View Product
        - generic [ref=e338]:
          - generic [ref=e339]:
            - generic [ref=e340]:
              - img "ecommerce website products"
              - heading "Rs. 679" [level=2] [ref=e341]
              - paragraph [ref=e342]: Full Sleeves Top Cherry - Pink
              - generic [ref=e343] [cursor=pointer]:
                - generic [ref=e344]: 
                - text: Add to cart
            - generic [ref=e345]:
              - heading "Rs. 679" [level=2] [ref=e346]
              - paragraph [ref=e347]: Full Sleeves Top Cherry - Pink
              - generic [ref=e348] [cursor=pointer]:
                - generic [ref=e349]: 
                - text: Add to cart
          - list [ref=e351]:
            - listitem [ref=e352]:
              - link " View Product" [ref=e353] [cursor=pointer]:
                - /url: /product_details/14
                - generic [ref=e354]: 
                - text: View Product
        - generic [ref=e356]:
          - generic [ref=e357]:
            - generic [ref=e358]:
              - img "ecommerce website products"
              - heading "Rs. 315" [level=2] [ref=e359]
              - paragraph [ref=e360]: Printed Off Shoulder Top - White
              - generic [ref=e361] [cursor=pointer]:
                - generic [ref=e362]: 
                - text: Add to cart
            - generic [ref=e363]:
              - heading "Rs. 315" [level=2] [ref=e364]
              - paragraph [ref=e365]: Printed Off Shoulder Top - White
              - generic [ref=e366] [cursor=pointer]:
                - generic [ref=e367]: 
                - text: Add to cart
          - list [ref=e369]:
            - listitem [ref=e370]:
              - link " View Product" [ref=e371] [cursor=pointer]:
                - /url: /product_details/15
                - generic [ref=e372]: 
                - text: View Product
        - generic [ref=e374]:
          - generic [ref=e375]:
            - generic [ref=e376]:
              - img "ecommerce website products"
              - heading "Rs. 478" [level=2] [ref=e377]
              - paragraph [ref=e378]: Sleeves Top and Short - Blue & Pink
              - generic [ref=e379] [cursor=pointer]:
                - generic [ref=e380]: 
                - text: Add to cart
            - generic [ref=e381]:
              - heading "Rs. 478" [level=2] [ref=e382]
              - paragraph [ref=e383]: Sleeves Top and Short - Blue & Pink
              - generic [ref=e384] [cursor=pointer]:
                - generic [ref=e385]: 
                - text: Add to cart
          - list [ref=e387]:
            - listitem [ref=e388]:
              - link " View Product" [ref=e389] [cursor=pointer]:
                - /url: /product_details/16
                - generic [ref=e390]: 
                - text: View Product
        - generic [ref=e392]:
          - generic [ref=e393]:
            - generic [ref=e394]:
              - img "ecommerce website products"
              - heading "Rs. 1200" [level=2] [ref=e395]
              - paragraph [ref=e396]: Little Girls Mr. Panda Shirt
              - generic [ref=e397] [cursor=pointer]:
                - generic [ref=e398]: 
                - text: Add to cart
            - generic [ref=e399]:
              - heading "Rs. 1200" [level=2] [ref=e400]
              - paragraph [ref=e401]: Little Girls Mr. Panda Shirt
              - generic [ref=e402] [cursor=pointer]:
                - generic [ref=e403]: 
                - text: Add to cart
          - list [ref=e405]:
            - listitem [ref=e406]:
              - link " View Product" [ref=e407] [cursor=pointer]:
                - /url: /product_details/18
                - generic [ref=e408]: 
                - text: View Product
        - generic [ref=e410]:
          - generic [ref=e411]:
            - generic [ref=e412]:
              - img "ecommerce website products"
              - heading "Rs. 1050" [level=2] [ref=e413]
              - paragraph [ref=e414]: Sleeveless Unicorn Patch Gown - Pink
              - generic [ref=e415] [cursor=pointer]:
                - generic [ref=e416]: 
                - text: Add to cart
            - generic [ref=e417]:
              - heading "Rs. 1050" [level=2] [ref=e418]
              - paragraph [ref=e419]: Sleeveless Unicorn Patch Gown - Pink
              - generic [ref=e420] [cursor=pointer]:
                - generic [ref=e421]: 
                - text: Add to cart
          - list [ref=e423]:
            - listitem [ref=e424]:
              - link " View Product" [ref=e425] [cursor=pointer]:
                - /url: /product_details/19
                - generic [ref=e426]: 
                - text: View Product
        - generic [ref=e428]:
          - generic [ref=e429]:
            - generic [ref=e430]:
              - img "ecommerce website products"
              - heading "Rs. 1190" [level=2] [ref=e431]
              - paragraph [ref=e432]: Cotton Mull Embroidered Dress
              - generic [ref=e433] [cursor=pointer]:
                - generic [ref=e434]: 
                - text: Add to cart
            - generic [ref=e435]:
              - heading "Rs. 1190" [level=2] [ref=e436]
              - paragraph [ref=e437]: Cotton Mull Embroidered Dress
              - generic [ref=e438] [cursor=pointer]:
                - generic [ref=e439]: 
                - text: Add to cart
          - list [ref=e441]:
            - listitem [ref=e442]:
              - link " View Product" [ref=e443] [cursor=pointer]:
                - /url: /product_details/20
                - generic [ref=e444]: 
                - text: View Product
        - generic [ref=e446]:
          - generic [ref=e447]:
            - generic [ref=e448]:
              - img "ecommerce website products"
              - heading "Rs. 1530" [level=2] [ref=e449]
              - paragraph [ref=e450]: Blue Cotton Indie Mickey Dress
              - generic [ref=e451] [cursor=pointer]:
                - generic [ref=e452]: 
                - text: Add to cart
            - generic [ref=e453]:
              - heading "Rs. 1530" [level=2] [ref=e454]
              - paragraph [ref=e455]: Blue Cotton Indie Mickey Dress
              - generic [ref=e456] [cursor=pointer]:
                - generic [ref=e457]: 
                - text: Add to cart
          - list [ref=e459]:
            - listitem [ref=e460]:
              - link " View Product" [ref=e461] [cursor=pointer]:
                - /url: /product_details/21
                - generic [ref=e462]: 
                - text: View Product
        - generic [ref=e464]:
          - generic [ref=e465]:
            - generic [ref=e466]:
              - img "ecommerce website products"
              - heading "Rs. 1600" [level=2] [ref=e467]
              - paragraph [ref=e468]: Long Maxi Tulle Fancy Dress Up Outfits -Pink
              - generic [ref=e469] [cursor=pointer]:
                - generic [ref=e470]: 
                - text: Add to cart
            - generic [ref=e471]:
              - heading "Rs. 1600" [level=2] [ref=e472]
              - paragraph [ref=e473]: Long Maxi Tulle Fancy Dress Up Outfits -Pink
              - generic [ref=e474] [cursor=pointer]:
                - generic [ref=e475]: 
                - text: Add to cart
          - list [ref=e477]:
            - listitem [ref=e478]:
              - link " View Product" [ref=e479] [cursor=pointer]:
                - /url: /product_details/22
                - generic [ref=e480]: 
                - text: View Product
        - generic [ref=e482]:
          - generic [ref=e483]:
            - generic [ref=e484]:
              - img "ecommerce website products"
              - heading "Rs. 1100" [level=2] [ref=e485]
              - paragraph [ref=e486]: Sleeveless Unicorn Print Fit & Flare Net Dress - Multi
              - generic [ref=e487] [cursor=pointer]:
                - generic [ref=e488]: 
                - text: Add to cart
            - generic [ref=e489]:
              - heading "Rs. 1100" [level=2] [ref=e490]
              - paragraph [ref=e491]: Sleeveless Unicorn Print Fit & Flare Net Dress - Multi
              - generic [ref=e492] [cursor=pointer]:
                - generic [ref=e493]: 
                - text: Add to cart
          - list [ref=e495]:
            - listitem [ref=e496]:
              - link " View Product" [ref=e497] [cursor=pointer]:
                - /url: /product_details/23
                - generic [ref=e498]: 
                - text: View Product
        - generic [ref=e500]:
          - generic [ref=e501]:
            - generic [ref=e502]:
              - img "ecommerce website products"
              - heading "Rs. 849" [level=2] [ref=e503]
              - paragraph [ref=e504]: Colour Blocked Shirt – Sky Blue
              - generic [ref=e505] [cursor=pointer]:
                - generic [ref=e506]: 
                - text: Add to cart
            - generic [ref=e507]:
              - heading "Rs. 849" [level=2] [ref=e508]
              - paragraph [ref=e509]: Colour Blocked Shirt – Sky Blue
              - generic [ref=e510] [cursor=pointer]:
                - generic [ref=e511]: 
                - text: Add to cart
          - list [ref=e513]:
            - listitem [ref=e514]:
              - link " View Product" [ref=e515] [cursor=pointer]:
                - /url: /product_details/24
                - generic [ref=e516]: 
                - text: View Product
        - generic [ref=e518]:
          - generic [ref=e519]:
            - generic [ref=e520]:
              - img "ecommerce website products"
              - heading "Rs. 1299" [level=2] [ref=e521]
              - paragraph [ref=e522]:
                - text: Pure Cotton V-Neck
                - link "T-Shirt" [ref=e523] [cursor=pointer]:
                  - /url: "#"
              - generic [ref=e526] [cursor=pointer]:
                - generic [ref=e527]: 
                - text: Add to cart
            - generic [ref=e528]:
              - heading "Rs. 1299" [level=2] [ref=e529]
              - paragraph [ref=e530]: Pure Cotton V-Neck T-Shirt
              - generic [ref=e531] [cursor=pointer]:
                - generic [ref=e532]: 
                - text: Add to cart
          - list [ref=e534]:
            - listitem [ref=e535]:
              - link " View Product" [ref=e536] [cursor=pointer]:
                - /url: /product_details/28
                - generic [ref=e537]: 
                - text: View Product
        - generic [ref=e539]:
          - generic [ref=e540]:
            - generic [ref=e541]:
              - img "ecommerce website products"
              - heading "Rs. 1000" [level=2] [ref=e542]
              - paragraph [ref=e543]: Green Side Placket Detail T-Shirt
              - generic [ref=e544] [cursor=pointer]:
                - generic [ref=e545]: 
                - text: Add to cart
            - generic [ref=e546]:
              - heading "Rs. 1000" [level=2] [ref=e547]
              - paragraph [ref=e548]: Green Side Placket Detail T-Shirt
              - generic [ref=e549] [cursor=pointer]:
                - generic [ref=e550]: 
                - text: Add to cart
          - list [ref=e552]:
            - listitem [ref=e553]:
              - link " View Product" [ref=e554] [cursor=pointer]:
                - /url: /product_details/29
                - generic [ref=e555]: 
                - text: View Product
        - generic [ref=e557]:
          - generic [ref=e558]:
            - generic [ref=e559]:
              - img "ecommerce website products"
              - heading "Rs. 1500" [level=2] [ref=e560]
              - paragraph [ref=e561]:
                - text: Premium Polo
                - link "T-Shirts" [ref=e562] [cursor=pointer]:
                  - /url: "#"
              - generic [ref=e565] [cursor=pointer]:
                - generic [ref=e566]: 
                - text: Add to cart
            - generic [ref=e567]:
              - heading "Rs. 1500" [level=2] [ref=e568]
              - paragraph [ref=e569]: Premium Polo T-Shirts
              - generic [ref=e570] [cursor=pointer]:
                - generic [ref=e571]: 
                - text: Add to cart
          - list [ref=e573]:
            - listitem [ref=e574]:
              - link " View Product" [ref=e575] [cursor=pointer]:
                - /url: /product_details/30
                - generic [ref=e576]: 
                - text: View Product
        - generic [ref=e578]:
          - generic [ref=e579]:
            - generic [ref=e580]:
              - img "ecommerce website products"
              - heading "Rs. 850" [level=2] [ref=e581]
              - paragraph [ref=e582]: Pure Cotton Neon Green Tshirt
              - generic [ref=e583] [cursor=pointer]:
                - generic [ref=e584]: 
                - text: Add to cart
            - generic [ref=e585]:
              - heading "Rs. 850" [level=2] [ref=e586]
              - paragraph [ref=e587]: Pure Cotton Neon Green Tshirt
              - generic [ref=e588] [cursor=pointer]:
                - generic [ref=e589]: 
                - text: Add to cart
          - list [ref=e591]:
            - listitem [ref=e592]:
              - link " View Product" [ref=e593] [cursor=pointer]:
                - /url: /product_details/31
                - generic [ref=e594]: 
                - text: View Product
        - generic [ref=e596]:
          - generic [ref=e597]:
            - generic [ref=e598]:
              - img "ecommerce website products"
              - heading "Rs. 799" [level=2] [ref=e599]
              - paragraph [ref=e600]: Soft Stretch Jeans
              - generic [ref=e601] [cursor=pointer]:
                - generic [ref=e602]: 
                - text: Add to cart
            - generic [ref=e603]:
              - heading "Rs. 799" [level=2] [ref=e604]
              - paragraph [ref=e605]: Soft Stretch Jeans
              - generic [ref=e606] [cursor=pointer]:
                - generic [ref=e607]: 
                - text: Add to cart
          - list [ref=e609]:
            - listitem [ref=e610]:
              - link " View Product" [ref=e611] [cursor=pointer]:
                - /url: /product_details/33
                - generic [ref=e612]: 
                - text: View Product
        - generic [ref=e614]:
          - generic [ref=e615]:
            - generic [ref=e616]:
              - img "ecommerce website products"
              - heading "Rs. 1200" [level=2] [ref=e617]
              - paragraph [ref=e618]: Regular Fit Straight Jeans
              - generic [ref=e619] [cursor=pointer]:
                - generic [ref=e620]: 
                - text: Add to cart
            - generic [ref=e621]:
              - heading "Rs. 1200" [level=2] [ref=e622]
              - paragraph [ref=e623]: Regular Fit Straight Jeans
              - generic [ref=e624] [cursor=pointer]:
                - generic [ref=e625]: 
                - text: Add to cart
          - list [ref=e627]:
            - listitem [ref=e628]:
              - link " View Product" [ref=e629] [cursor=pointer]:
                - /url: /product_details/35
                - generic [ref=e630]: 
                - text: View Product
        - generic [ref=e632]:
          - generic [ref=e633]:
            - generic [ref=e634]:
              - img "ecommerce website products"
              - heading "Rs. 1400" [level=2] [ref=e635]
              - paragraph [ref=e636]: Grunt Blue Slim Fit Jeans
              - generic [ref=e637] [cursor=pointer]:
                - generic [ref=e638]: 
                - text: Add to cart
            - generic [ref=e639]:
              - heading "Rs. 1400" [level=2] [ref=e640]
              - paragraph [ref=e641]: Grunt Blue Slim Fit Jeans
              - generic [ref=e642] [cursor=pointer]:
                - generic [ref=e643]: 
                - text: Add to cart
          - list [ref=e645]:
            - listitem [ref=e646]:
              - link " View Product" [ref=e647] [cursor=pointer]:
                - /url: /product_details/37
                - generic [ref=e648]: 
                - text: View Product
        - generic [ref=e650]:
          - generic [ref=e651]:
            - generic [ref=e652]:
              - img "ecommerce website products"
              - heading "Rs. 2300" [level=2] [ref=e653]
              - paragraph [ref=e654]: Rose Pink Embroidered Maxi Dress
              - generic [ref=e655] [cursor=pointer]:
                - generic [ref=e656]: 
                - text: Add to cart
            - generic [ref=e657]:
              - heading "Rs. 2300" [level=2] [ref=e658]
              - paragraph [ref=e659]: Rose Pink Embroidered Maxi Dress
              - generic [ref=e660] [cursor=pointer]:
                - generic [ref=e661]: 
                - text: Add to cart
          - list [ref=e663]:
            - listitem [ref=e664]:
              - link " View Product" [ref=e665] [cursor=pointer]:
                - /url: /product_details/38
                - generic [ref=e666]: 
                - text: View Product
        - generic [ref=e668]:
          - generic [ref=e669]:
            - generic [ref=e670]:
              - img "ecommerce website products"
              - heading "Rs. 3000" [level=2] [ref=e671]
              - paragraph [ref=e672]: Cotton Silk Hand Block Print Saree
              - generic [ref=e673] [cursor=pointer]:
                - generic [ref=e674]: 
                - text: Add to cart
            - generic [ref=e675]:
              - heading "Rs. 3000" [level=2] [ref=e676]
              - paragraph [ref=e677]: Cotton Silk Hand Block Print Saree
              - generic [ref=e678] [cursor=pointer]:
                - generic [ref=e679]: 
                - text: Add to cart
          - list [ref=e681]:
            - listitem [ref=e682]:
              - link " View Product" [ref=e683] [cursor=pointer]:
                - /url: /product_details/39
                - generic [ref=e684]: 
                - text: View Product
        - generic [ref=e686]:
          - generic [ref=e687]:
            - generic [ref=e688]:
              - img "ecommerce website products"
              - heading "Rs. 3500" [level=2] [ref=e689]
              - paragraph [ref=e690]: Rust Red Linen Saree
              - generic [ref=e691] [cursor=pointer]:
                - generic [ref=e692]: 
                - text: Add to cart
            - generic [ref=e693]:
              - heading "Rs. 3500" [level=2] [ref=e694]
              - paragraph [ref=e695]: Rust Red Linen Saree
              - generic [ref=e696] [cursor=pointer]:
                - generic [ref=e697]: 
                - text: Add to cart
          - list [ref=e699]:
            - listitem [ref=e700]:
              - link " View Product" [ref=e701] [cursor=pointer]:
                - /url: /product_details/40
                - generic [ref=e702]: 
                - text: View Product
        - generic [ref=e704]:
          - generic [ref=e705]:
            - generic [ref=e706]:
              - img "ecommerce website products"
              - heading "Rs. 5000" [level=2] [ref=e707]
              - paragraph [ref=e708]: Beautiful Peacock Blue Cotton Linen Saree
              - generic [ref=e709] [cursor=pointer]:
                - generic [ref=e710]: 
                - text: Add to cart
            - generic [ref=e711]:
              - heading "Rs. 5000" [level=2] [ref=e712]
              - paragraph [ref=e713]: Beautiful Peacock Blue Cotton Linen Saree
              - generic [ref=e714] [cursor=pointer]:
                - generic [ref=e715]: 
                - text: Add to cart
          - list [ref=e717]:
            - listitem [ref=e718]:
              - link " View Product" [ref=e719] [cursor=pointer]:
                - /url: /product_details/41
                - generic [ref=e720]: 
                - text: View Product
        - generic [ref=e722]:
          - generic [ref=e723]:
            - generic [ref=e724]:
              - img "ecommerce website products"
              - heading "Rs. 1400" [level=2] [ref=e725]
              - paragraph [ref=e726]: Lace Top For Women
              - generic [ref=e727] [cursor=pointer]:
                - generic [ref=e728]: 
                - text: Add to cart
            - generic [ref=e729]:
              - heading "Rs. 1400" [level=2] [ref=e730]
              - paragraph [ref=e731]: Lace Top For Women
              - generic [ref=e732] [cursor=pointer]:
                - generic [ref=e733]: 
                - text: Add to cart
          - list [ref=e735]:
            - listitem [ref=e736]:
              - link " View Product" [ref=e737] [cursor=pointer]:
                - /url: /product_details/42
                - generic [ref=e738]: 
                - text: View Product
        - generic [ref=e740]:
          - generic [ref=e741]:
            - generic [ref=e742]:
              - img "ecommerce website products"
              - heading "Rs. 1389" [level=2] [ref=e743]
              - paragraph [ref=e744]: GRAPHIC DESIGN MEN T SHIRT - BLUE
              - generic [ref=e745] [cursor=pointer]:
                - generic [ref=e746]: 
                - text: Add to cart
            - generic [ref=e747]:
              - heading "Rs. 1389" [level=2] [ref=e748]
              - paragraph [ref=e749]: GRAPHIC DESIGN MEN T SHIRT - BLUE
              - generic [ref=e750] [cursor=pointer]:
                - generic [ref=e751]: 
                - text: Add to cart
          - list [ref=e753]:
            - listitem [ref=e754]:
              - link " View Product" [ref=e755] [cursor=pointer]:
                - /url: /product_details/43
                - generic [ref=e756]: 
                - text: View Product
      - generic [ref=e757]:
        - heading "recommended items" [level=2] [ref=e758]
        - generic [ref=e759]:
          - generic [ref=e760]:
            - text:   
            - generic:
              - generic [ref=e764]:
                - img "ecommerce website products" [ref=e765]
                - heading "Rs. 1500" [level=2] [ref=e766]
                - paragraph [ref=e767]: Stylish Dress
                - generic [ref=e768] [cursor=pointer]:
                  - generic [ref=e769]: 
                  - text: Add to cart
              - generic [ref=e773]:
                - img "ecommerce website products" [ref=e774]
                - heading "Rs. 600" [level=2] [ref=e775]
                - paragraph [ref=e776]: Winter Top
                - generic [ref=e777] [cursor=pointer]:
                  - generic [ref=e778]: 
                  - text: Add to cart
              - generic [ref=e782]:
                - img "ecommerce website products" [ref=e783]
                - heading "Rs. 400" [level=2] [ref=e784]
                - paragraph [ref=e785]: Summer White Top
                - generic [ref=e786] [cursor=pointer]:
                  - generic [ref=e787]: 
                  - text: Add to cart
          - link "" [ref=e788] [cursor=pointer]:
            - /url: "#recommended-item-carousel"
          - link "" [ref=e790] [cursor=pointer]:
            - /url: "#recommended-item-carousel"
  - insertion [ref=e793]
  - contentinfo [ref=e795]:
    - generic [ref=e800]:
      - heading "Subscription" [level=2] [ref=e801]
      - generic [ref=e802]:
        - textbox "Your email address" [ref=e803]
        - button "" [ref=e804] [cursor=pointer]
        - paragraph [ref=e806]: Get the most recent updates from our site and be updated your self...
    - paragraph [ref=e810]: Copyright © 2021 All rights reserved
  - text: 
```

# Test source

```ts
  1   | import { Page, Locator } from '@playwright/test';
  2   | import { Logger } from '../utils/Logger';
  3   | 
  4   | export class BasePage {
  5   |    protected readonly page: Page;
  6   | 
  7   |     constructor(page: Page) {
  8   |         this.page = page;
  9   |     }   
  10  | 
  11  | //============== This Method use for Navigate to URL ==============//
  12  | async goto(url: string): Promise<void> {
  13  |     try {
  14  |         Logger.info(`Navigating to '${url}'`);
  15  | 
  16  |         await this.page.goto(url, {
  17  |             waitUntil: 'domcontentloaded',
  18  |         });
  19  | 
  20  |         Logger.success(`Successfully navigated to '${url}'`);
  21  |     } catch (error) {
  22  |         const message = error instanceof Error ? error.message : String(error);
  23  |         Logger.error(`Failed to navigate to '${url}'. ${message}`);
  24  |         throw error;
  25  |     }
  26  | }
  27  | 
  28  | //============== This Method use for Click ==============//
  29  | async click(locator: Locator, elementName: string): Promise<void> {
  30  |     try {
  31  |         Logger.info(`Clicking on '${elementName}'`);
  32  | 
> 33  |         await locator.click();
      |                       ^ Error: locator.click: Error: strict mode violation: getByRole('link', { name: 'Test Cases' }) resolved to 2 elements:
  34  | 
  35  |         Logger.success(`Successfully clicked on '${elementName}'`);
  36  |     } catch (error) {
  37  |          const message = error instanceof Error ? error.message : String(error);
  38  |          Logger.error(`Failed to click on '${elementName}'. ${message}`);
  39  |          throw error;
  40  |         
  41  |     }
  42  | }
  43  | 
  44  | //============== This Method use for Double Click ==============//
  45  | async doubleClick(locator: Locator, elementName: string): Promise<void> {
  46  |     try {
  47  |         Logger.info(`Double clicking on '${elementName}'`);
  48  | 
  49  |         await locator.dblclick();
  50  | 
  51  |         Logger.success(`Successfully double clicked on '${elementName}'`);
  52  |     } catch (error) {
  53  |     const message = error instanceof Error ? error.message : String(error);
  54  |     Logger.error(`Failed to double click on '${elementName}'. ${message}`);
  55  |     throw error;
  56  |     }
  57  | }
  58  | 
  59  | //============== This Method use for Right Click ==============//
  60  | async rightClick(locator: Locator, elementName: string): Promise<void> {
  61  |     try {
  62  |         Logger.info(`Right clicking on '${elementName}'`);
  63  | 
  64  |         await locator.click({ button: 'right' });
  65  | 
  66  |         Logger.success(`Successfully right clicked on '${elementName}'`);
  67  |     } catch (error) {
  68  |          const message = error instanceof Error ? error.message : String(error);
  69  |          Logger.error(`Failed to right click on '${elementName}'. ${message}`);
  70  |           throw error;
  71  |     }
  72  | }
  73  | 
  74  | //============== This Method use for Hover ==============//
  75  | async hover(locator: Locator, elementName: string): Promise<void> {
  76  |     try {
  77  |         Logger.info(`Hovering over '${elementName}'`);
  78  | 
  79  |         await locator.hover();
  80  | 
  81  |         Logger.success(`Successfully hovered over '${elementName}'`);
  82  |     } catch (error) {
  83  |        const message = error instanceof Error ? error.message : String(error);
  84  |        Logger.error(`Failed to hover on '${elementName}'. ${message}`);
  85  |        throw error;
  86  |     }
  87  | }
  88  | 
  89  | //============== This Method use for Fill Text ==============//
  90  | async fill(locator: Locator, text: string, elementName: string): Promise<void> {
  91  |     try {
  92  |         Logger.info(`Entering text into '${elementName}'`);
  93  | 
  94  |         await locator.fill(text);
  95  | 
  96  |         Logger.success(`Successfully entered text into '${elementName}'`);
  97  |     } catch (error) {
  98  |         const message = error instanceof Error ? error.message : String(error);
  99  |         Logger.error(`Failed to enter text into '${elementName}'. ${message}`);
  100 |         throw error;
  101 |     }
  102 | }
  103 | 
  104 | //============== This Method use for Clear Text ==============//
  105 | async clear(locator: Locator, elementName: string): Promise<void> {
  106 |     try {
  107 |         Logger.info(`Clearing text from '${elementName}'`);
  108 | 
  109 |         await locator.fill('');
  110 | 
  111 |         Logger.success(`Successfully cleared '${elementName}'`);
  112 |     } catch (error) {
  113 |          const message = error instanceof Error ? error.message : String(error);
  114 |          Logger.error(`Failed to clear '${elementName}'. ${message}`);
  115 |          throw error;
  116 |     }
  117 | }
  118 | 
  119 | //============== This Method use for Press Key ==============//
  120 | async pressKey(locator: Locator, key: string, elementName: string): Promise<void> {
  121 |     try {
  122 |         Logger.info(`Pressing '${key}' on '${elementName}'`);
  123 | 
  124 |         await locator.press(key);
  125 | 
  126 |         Logger.success(`Successfully pressed '${key}' on '${elementName}'`);
  127 |     } catch (error) {
  128 |         const message = error instanceof Error ? error.message : String(error);
  129 |         Logger.error(`Failed to press '${key}' on '${elementName}'. ${message}`);
  130 |         throw error;
  131 |     }
  132 | }
  133 | 
```