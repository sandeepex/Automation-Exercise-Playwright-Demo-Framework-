# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: UI\HomeTest.spec.ts >> Automation Exercise - Home Page Test Suite >> TC14 - Verify Navigation to Test Cases Page
- Location: tests\UI\HomeTest.spec.ts:144:5

# Error details

```
Error: locator.click: Error: strict mode violation: getByRole('link', { name: /Test Cases/i }) resolved to 2 elements:
    1) <a href="/test_cases">…</a> aka getByRole('link', { name: ' Test Cases' })
    2) <a href="/test_cases" class="test_cases_list">…</a> aka getByRole('link', { name: 'Test Cases', exact: true })

Call log:
  - waiting for getByRole('link', { name: /Test Cases/i })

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
            - link "Automation practice website" [ref=e51] [cursor=pointer]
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
        - generic [ref=e94]:
          - heading "These are topics related to the article that might interest you" [level=2] [ref=e96]: Discover more
          - link "Software Testing courses" [ref=e97] [cursor=pointer]
          - link "API Testing tutorials" [ref=e102] [cursor=pointer]
          - link "API design tools" [ref=e107] [cursor=pointer]
          - link "QA Engineer training" [ref=e112] [cursor=pointer]
          - link "Test Case templates" [ref=e117] [cursor=pointer]
          - link "Automation Engineer jobs" [ref=e122] [cursor=pointer]
          - link "Source Robotics" [ref=e127] [cursor=pointer]
          - link "Website development services" [ref=e132] [cursor=pointer]
      - generic [ref=e137]:
        - heading "Brands" [level=2] [ref=e138]
        - list [ref=e140]:
          - listitem [ref=e141]:
            - link "(6) Polo" [ref=e142] [cursor=pointer]:
              - /url: /brand_products/Polo
              - generic [ref=e143]: (6)
              - text: Polo
          - listitem [ref=e144]:
            - link "(5) H&M" [ref=e145] [cursor=pointer]:
              - /url: /brand_products/H&M
              - generic [ref=e146]: (5)
              - text: H&M
          - listitem [ref=e147]:
            - link "(5) Madame" [ref=e148] [cursor=pointer]:
              - /url: /brand_products/Madame
              - generic [ref=e149]: (5)
              - text: Madame
          - listitem [ref=e150]:
            - link "(3) Mast & Harbour" [ref=e151] [cursor=pointer]:
              - /url: /brand_products/Mast & Harbour
              - generic [ref=e152]: (3)
              - text: Mast & Harbour
          - listitem [ref=e153]:
            - link "(4) Babyhug" [ref=e154] [cursor=pointer]:
              - /url: /brand_products/Babyhug
              - generic [ref=e155]: (4)
              - text: Babyhug
          - listitem [ref=e156]:
            - link "(3) Allen Solly Junior" [ref=e157] [cursor=pointer]:
              - /url: /brand_products/Allen Solly Junior
              - generic [ref=e158]: (3)
              - text: Allen Solly Junior
          - listitem [ref=e159]:
            - link "(3) Kookie Kids" [ref=e160] [cursor=pointer]:
              - /url: /brand_products/Kookie Kids
              - generic [ref=e161]: (3)
              - text: Kookie Kids
          - listitem [ref=e162]:
            - link "(5) Biba" [ref=e163] [cursor=pointer]:
              - /url: /brand_products/Biba
              - generic [ref=e164]: (5)
              - text: Biba
    - generic [ref=e165]:
      - generic [ref=e166]:
        - heading "Features Items" [level=2] [ref=e167]
        - generic [ref=e169]:
          - generic [ref=e170]:
            - generic [ref=e171]:
              - img "ecommerce website products" [ref=e172]
              - heading "Rs. 500" [level=2] [ref=e173]
              - paragraph [ref=e174]: Blue Top
              - generic [ref=e175] [cursor=pointer]:
                - generic [ref=e176]: 
                - text: Add to cart
            - generic [ref=e177]:
              - heading "Rs. 500" [level=2] [ref=e178]
              - paragraph [ref=e179]: Blue Top
              - generic [ref=e180] [cursor=pointer]:
                - generic [ref=e181]: 
                - text: Add to cart
          - list [ref=e183]:
            - listitem [ref=e184]:
              - link " View Product" [ref=e185] [cursor=pointer]:
                - /url: /product_details/1
                - generic [ref=e186]: 
                - text: View Product
        - generic [ref=e188]:
          - generic [ref=e189]:
            - generic [ref=e190]:
              - img "ecommerce website products" [ref=e191]
              - heading "Rs. 400" [level=2] [ref=e192]
              - paragraph [ref=e193]:
                - text: Men
                - link "Tshirt" [ref=e194] [cursor=pointer]:
                  - /url: "#"
              - generic [ref=e197] [cursor=pointer]:
                - generic [ref=e198]: 
                - text: Add to cart
            - generic [ref=e199]:
              - heading "Rs. 400" [level=2] [ref=e200]
              - paragraph [ref=e201]: Men Tshirt
              - generic [ref=e202] [cursor=pointer]:
                - generic [ref=e203]: 
                - text: Add to cart
          - list [ref=e205]:
            - listitem [ref=e206]:
              - link " View Product" [ref=e207] [cursor=pointer]:
                - /url: /product_details/2
                - generic [ref=e208]: 
                - text: View Product
        - generic [ref=e210]:
          - generic [ref=e211]:
            - generic [ref=e212]:
              - img "ecommerce website products" [ref=e213]
              - heading "Rs. 1000" [level=2] [ref=e214]
              - paragraph [ref=e215]:
                - text: Sleeveless Dress
                - link "Dress designs" [ref=e216] [cursor=pointer]
              - generic [ref=e220] [cursor=pointer]:
                - generic [ref=e221]: 
                - text: Add to cart
            - generic [ref=e222]:
              - heading "Rs. 1000" [level=2] [ref=e223]
              - paragraph [ref=e224]: Sleeveless Dress
              - generic [ref=e225] [cursor=pointer]:
                - generic [ref=e226]: 
                - text: Add to cart
          - list [ref=e228]:
            - listitem [ref=e229]:
              - link " View Product" [ref=e230] [cursor=pointer]:
                - /url: /product_details/3
                - generic [ref=e231]: 
                - text: View Product
        - generic [ref=e233]:
          - generic [ref=e234]:
            - generic [ref=e235]:
              - img "ecommerce website products" [ref=e236]
              - heading "Rs. 1500" [level=2] [ref=e237]
              - paragraph [ref=e238]:
                - text: Stylish Dress
                - link "Dress designs" [ref=e239] [cursor=pointer]
              - generic [ref=e243] [cursor=pointer]:
                - generic [ref=e244]: 
                - text: Add to cart
            - generic [ref=e245]:
              - heading "Rs. 1500" [level=2] [ref=e246]
              - paragraph [ref=e247]: Stylish Dress
              - generic [ref=e248] [cursor=pointer]:
                - generic [ref=e249]: 
                - text: Add to cart
          - list [ref=e251]:
            - listitem [ref=e252]:
              - link " View Product" [ref=e253] [cursor=pointer]:
                - /url: /product_details/4
                - generic [ref=e254]: 
                - text: View Product
        - generic [ref=e256]:
          - generic [ref=e257]:
            - generic [ref=e258]:
              - img "ecommerce website products" [ref=e259]
              - heading "Rs. 600" [level=2] [ref=e260]
              - paragraph [ref=e261]: Winter Top
              - generic [ref=e262] [cursor=pointer]:
                - generic [ref=e263]: 
                - text: Add to cart
            - generic [ref=e264]:
              - heading "Rs. 600" [level=2] [ref=e265]
              - paragraph [ref=e266]: Winter Top
              - generic [ref=e267] [cursor=pointer]:
                - generic [ref=e268]: 
                - text: Add to cart
          - list [ref=e270]:
            - listitem [ref=e271]:
              - link " View Product" [ref=e272] [cursor=pointer]:
                - /url: /product_details/5
                - generic [ref=e273]: 
                - text: View Product
        - generic [ref=e275]:
          - generic [ref=e276]:
            - generic [ref=e277]:
              - img "ecommerce website products" [ref=e278]
              - heading "Rs. 400" [level=2] [ref=e279]
              - paragraph [ref=e280]: Summer White Top
              - generic [ref=e281] [cursor=pointer]:
                - generic [ref=e282]: 
                - text: Add to cart
            - generic [ref=e283]:
              - heading "Rs. 400" [level=2] [ref=e284]
              - paragraph [ref=e285]: Summer White Top
              - generic [ref=e286] [cursor=pointer]:
                - generic [ref=e287]: 
                - text: Add to cart
          - list [ref=e289]:
            - listitem [ref=e290]:
              - link " View Product" [ref=e291] [cursor=pointer]:
                - /url: /product_details/6
                - generic [ref=e292]: 
                - text: View Product
        - generic [ref=e294]:
          - generic [ref=e295]:
            - generic [ref=e296]:
              - img "ecommerce website products" [ref=e297]
              - heading "Rs. 1000" [level=2] [ref=e298]
              - paragraph [ref=e299]: Madame Top For Women
              - generic [ref=e300] [cursor=pointer]:
                - generic [ref=e301]: 
                - text: Add to cart
            - generic [ref=e302]:
              - heading "Rs. 1000" [level=2] [ref=e303]
              - paragraph [ref=e304]: Madame Top For Women
              - generic [ref=e305] [cursor=pointer]:
                - generic [ref=e306]: 
                - text: Add to cart
          - list [ref=e308]:
            - listitem [ref=e309]:
              - link " View Product" [ref=e310] [cursor=pointer]:
                - /url: /product_details/7
                - generic [ref=e311]: 
                - text: View Product
        - generic [ref=e313]:
          - generic [ref=e314]:
            - generic [ref=e315]:
              - img "ecommerce website products" [ref=e316]
              - heading "Rs. 700" [level=2] [ref=e317]
              - paragraph [ref=e318]: Fancy Green Top
              - generic [ref=e319] [cursor=pointer]:
                - generic [ref=e320]: 
                - text: Add to cart
            - generic [ref=e321]:
              - heading "Rs. 700" [level=2] [ref=e322]
              - paragraph [ref=e323]: Fancy Green Top
              - generic [ref=e324] [cursor=pointer]:
                - generic [ref=e325]: 
                - text: Add to cart
          - list [ref=e327]:
            - listitem [ref=e328]:
              - link " View Product" [ref=e329] [cursor=pointer]:
                - /url: /product_details/8
                - generic [ref=e330]: 
                - text: View Product
        - generic [ref=e332]:
          - generic [ref=e333]:
            - generic [ref=e334]:
              - img "ecommerce website products" [ref=e335]
              - heading "Rs. 499" [level=2] [ref=e336]
              - paragraph [ref=e337]: Sleeves Printed Top - White
              - generic [ref=e338] [cursor=pointer]:
                - generic [ref=e339]: 
                - text: Add to cart
            - generic [ref=e340]:
              - heading "Rs. 499" [level=2] [ref=e341]
              - paragraph [ref=e342]: Sleeves Printed Top - White
              - generic [ref=e343] [cursor=pointer]:
                - generic [ref=e344]: 
                - text: Add to cart
          - list [ref=e346]:
            - listitem [ref=e347]:
              - link " View Product" [ref=e348] [cursor=pointer]:
                - /url: /product_details/11
                - generic [ref=e349]: 
                - text: View Product
        - generic [ref=e351]:
          - generic [ref=e352]:
            - generic [ref=e353]:
              - img "ecommerce website products" [ref=e354]
              - heading "Rs. 359" [level=2] [ref=e355]
              - paragraph [ref=e356]: Half Sleeves Top Schiffli Detailing - Pink
              - generic [ref=e357] [cursor=pointer]:
                - generic [ref=e358]: 
                - text: Add to cart
            - generic [ref=e359]:
              - heading "Rs. 359" [level=2] [ref=e360]
              - paragraph [ref=e361]: Half Sleeves Top Schiffli Detailing - Pink
              - generic [ref=e362] [cursor=pointer]:
                - generic [ref=e363]: 
                - text: Add to cart
          - list [ref=e365]:
            - listitem [ref=e366]:
              - link " View Product" [ref=e367] [cursor=pointer]:
                - /url: /product_details/12
                - generic [ref=e368]: 
                - text: View Product
        - generic [ref=e370]:
          - generic [ref=e371]:
            - generic [ref=e372]:
              - img "ecommerce website products" [ref=e373]
              - heading "Rs. 278" [level=2] [ref=e374]
              - paragraph [ref=e375]: Frozen Tops For Kids
              - generic [ref=e376] [cursor=pointer]:
                - generic [ref=e377]: 
                - text: Add to cart
            - generic [ref=e378]:
              - heading "Rs. 278" [level=2] [ref=e379]
              - paragraph [ref=e380]: Frozen Tops For Kids
              - generic [ref=e381] [cursor=pointer]:
                - generic [ref=e382]: 
                - text: Add to cart
          - list [ref=e384]:
            - listitem [ref=e385]:
              - link " View Product" [ref=e386] [cursor=pointer]:
                - /url: /product_details/13
                - generic [ref=e387]: 
                - text: View Product
        - generic [ref=e389]:
          - generic [ref=e390]:
            - generic [ref=e391]:
              - img "ecommerce website products" [ref=e392]
              - heading "Rs. 679" [level=2] [ref=e393]
              - paragraph [ref=e394]: Full Sleeves Top Cherry - Pink
              - generic [ref=e395] [cursor=pointer]:
                - generic [ref=e396]: 
                - text: Add to cart
            - generic [ref=e397]:
              - heading "Rs. 679" [level=2] [ref=e398]
              - paragraph [ref=e399]: Full Sleeves Top Cherry - Pink
              - generic [ref=e400] [cursor=pointer]:
                - generic [ref=e401]: 
                - text: Add to cart
          - list [ref=e403]:
            - listitem [ref=e404]:
              - link " View Product" [ref=e405] [cursor=pointer]:
                - /url: /product_details/14
                - generic [ref=e406]: 
                - text: View Product
        - generic [ref=e408]:
          - generic [ref=e409]:
            - generic [ref=e410]:
              - img "ecommerce website products" [ref=e411]
              - heading "Rs. 315" [level=2] [ref=e412]
              - paragraph [ref=e413]: Printed Off Shoulder Top - White
              - generic [ref=e414] [cursor=pointer]:
                - generic [ref=e415]: 
                - text: Add to cart
            - generic [ref=e416]:
              - heading "Rs. 315" [level=2] [ref=e417]
              - paragraph [ref=e418]: Printed Off Shoulder Top - White
              - generic [ref=e419] [cursor=pointer]:
                - generic [ref=e420]: 
                - text: Add to cart
          - list [ref=e422]:
            - listitem [ref=e423]:
              - link " View Product" [ref=e424] [cursor=pointer]:
                - /url: /product_details/15
                - generic [ref=e425]: 
                - text: View Product
        - generic [ref=e427]:
          - generic [ref=e428]:
            - generic [ref=e429]:
              - img "ecommerce website products" [ref=e430]
              - heading "Rs. 478" [level=2] [ref=e431]
              - paragraph [ref=e432]: Sleeves Top and Short - Blue & Pink
              - generic [ref=e433] [cursor=pointer]:
                - generic [ref=e434]: 
                - text: Add to cart
            - generic [ref=e435]:
              - heading "Rs. 478" [level=2] [ref=e436]
              - paragraph [ref=e437]: Sleeves Top and Short - Blue & Pink
              - generic [ref=e438] [cursor=pointer]:
                - generic [ref=e439]: 
                - text: Add to cart
          - list [ref=e441]:
            - listitem [ref=e442]:
              - link " View Product" [ref=e443] [cursor=pointer]:
                - /url: /product_details/16
                - generic [ref=e444]: 
                - text: View Product
        - generic [ref=e446]:
          - generic [ref=e447]:
            - generic [ref=e448]:
              - img "ecommerce website products" [ref=e449]
              - heading "Rs. 1200" [level=2] [ref=e450]
              - paragraph [ref=e451]: Little Girls Mr. Panda Shirt
              - generic [ref=e452] [cursor=pointer]:
                - generic [ref=e453]: 
                - text: Add to cart
            - generic [ref=e454]:
              - heading "Rs. 1200" [level=2] [ref=e455]
              - paragraph [ref=e456]: Little Girls Mr. Panda Shirt
              - generic [ref=e457] [cursor=pointer]:
                - generic [ref=e458]: 
                - text: Add to cart
          - list [ref=e460]:
            - listitem [ref=e461]:
              - link " View Product" [ref=e462] [cursor=pointer]:
                - /url: /product_details/18
                - generic [ref=e463]: 
                - text: View Product
        - generic [ref=e465]:
          - generic [ref=e466]:
            - generic [ref=e467]:
              - img "ecommerce website products" [ref=e468]
              - heading "Rs. 1050" [level=2] [ref=e469]
              - paragraph [ref=e470]: Sleeveless Unicorn Patch Gown - Pink
              - generic [ref=e471] [cursor=pointer]:
                - generic [ref=e472]: 
                - text: Add to cart
            - generic [ref=e473]:
              - heading "Rs. 1050" [level=2] [ref=e474]
              - paragraph [ref=e475]: Sleeveless Unicorn Patch Gown - Pink
              - generic [ref=e476] [cursor=pointer]:
                - generic [ref=e477]: 
                - text: Add to cart
          - list [ref=e479]:
            - listitem [ref=e480]:
              - link " View Product" [ref=e481] [cursor=pointer]:
                - /url: /product_details/19
                - generic [ref=e482]: 
                - text: View Product
        - generic [ref=e484]:
          - generic [ref=e485]:
            - generic [ref=e486]:
              - img "ecommerce website products" [ref=e487]
              - heading "Rs. 1190" [level=2] [ref=e488]
              - paragraph [ref=e489]: Cotton Mull Embroidered Dress
              - generic [ref=e490] [cursor=pointer]:
                - generic [ref=e491]: 
                - text: Add to cart
            - generic [ref=e492]:
              - heading "Rs. 1190" [level=2] [ref=e493]
              - paragraph [ref=e494]: Cotton Mull Embroidered Dress
              - generic [ref=e495] [cursor=pointer]:
                - generic [ref=e496]: 
                - text: Add to cart
          - list [ref=e498]:
            - listitem [ref=e499]:
              - link " View Product" [ref=e500] [cursor=pointer]:
                - /url: /product_details/20
                - generic [ref=e501]: 
                - text: View Product
        - generic [ref=e503]:
          - generic [ref=e504]:
            - generic [ref=e505]:
              - img "ecommerce website products" [ref=e506]
              - heading "Rs. 1530" [level=2] [ref=e507]
              - paragraph [ref=e508]: Blue Cotton Indie Mickey Dress
              - generic [ref=e509] [cursor=pointer]:
                - generic [ref=e510]: 
                - text: Add to cart
            - generic [ref=e511]:
              - heading "Rs. 1530" [level=2] [ref=e512]
              - paragraph [ref=e513]: Blue Cotton Indie Mickey Dress
              - generic [ref=e514] [cursor=pointer]:
                - generic [ref=e515]: 
                - text: Add to cart
          - list [ref=e517]:
            - listitem [ref=e518]:
              - link " View Product" [ref=e519] [cursor=pointer]:
                - /url: /product_details/21
                - generic [ref=e520]: 
                - text: View Product
        - generic [ref=e522]:
          - generic [ref=e523]:
            - generic [ref=e524]:
              - img "ecommerce website products" [ref=e525]
              - heading "Rs. 1600" [level=2] [ref=e526]
              - paragraph [ref=e527]: Long Maxi Tulle Fancy Dress Up Outfits -Pink
              - generic [ref=e528] [cursor=pointer]:
                - generic [ref=e529]: 
                - text: Add to cart
            - generic [ref=e530]:
              - heading "Rs. 1600" [level=2] [ref=e531]
              - paragraph [ref=e532]: Long Maxi Tulle Fancy Dress Up Outfits -Pink
              - generic [ref=e533] [cursor=pointer]:
                - generic [ref=e534]: 
                - text: Add to cart
          - list [ref=e536]:
            - listitem [ref=e537]:
              - link " View Product" [ref=e538] [cursor=pointer]:
                - /url: /product_details/22
                - generic [ref=e539]: 
                - text: View Product
        - generic [ref=e541]:
          - generic [ref=e542]:
            - generic [ref=e543]:
              - img "ecommerce website products" [ref=e544]
              - heading "Rs. 1100" [level=2] [ref=e545]
              - paragraph [ref=e546]: Sleeveless Unicorn Print Fit & Flare Net Dress - Multi
              - generic [ref=e547] [cursor=pointer]:
                - generic [ref=e548]: 
                - text: Add to cart
            - generic [ref=e549]:
              - heading "Rs. 1100" [level=2] [ref=e550]
              - paragraph [ref=e551]: Sleeveless Unicorn Print Fit & Flare Net Dress - Multi
              - generic [ref=e552] [cursor=pointer]:
                - generic [ref=e553]: 
                - text: Add to cart
          - list [ref=e555]:
            - listitem [ref=e556]:
              - link " View Product" [ref=e557] [cursor=pointer]:
                - /url: /product_details/23
                - generic [ref=e558]: 
                - text: View Product
        - generic [ref=e560]:
          - generic [ref=e561]:
            - generic [ref=e562]:
              - img "ecommerce website products" [ref=e563]
              - heading "Rs. 849" [level=2] [ref=e564]
              - paragraph [ref=e565]: Colour Blocked Shirt – Sky Blue
              - generic [ref=e566] [cursor=pointer]:
                - generic [ref=e567]: 
                - text: Add to cart
            - generic [ref=e568]:
              - heading "Rs. 849" [level=2] [ref=e569]
              - paragraph [ref=e570]: Colour Blocked Shirt – Sky Blue
              - generic [ref=e571] [cursor=pointer]:
                - generic [ref=e572]: 
                - text: Add to cart
          - list [ref=e574]:
            - listitem [ref=e575]:
              - link " View Product" [ref=e576] [cursor=pointer]:
                - /url: /product_details/24
                - generic [ref=e577]: 
                - text: View Product
        - generic [ref=e579]:
          - generic [ref=e580]:
            - generic [ref=e581]:
              - img "ecommerce website products" [ref=e582]
              - heading "Rs. 1299" [level=2] [ref=e583]
              - paragraph [ref=e584]:
                - text: Pure Cotton V-Neck
                - link "T-Shirt" [ref=e585] [cursor=pointer]:
                  - /url: "#"
              - generic [ref=e588] [cursor=pointer]:
                - generic [ref=e589]: 
                - text: Add to cart
            - generic [ref=e590]:
              - heading "Rs. 1299" [level=2] [ref=e591]
              - paragraph [ref=e592]: Pure Cotton V-Neck T-Shirt
              - generic [ref=e593] [cursor=pointer]:
                - generic [ref=e594]: 
                - text: Add to cart
          - list [ref=e596]:
            - listitem [ref=e597]:
              - link " View Product" [ref=e598] [cursor=pointer]:
                - /url: /product_details/28
                - generic [ref=e599]: 
                - text: View Product
        - generic [ref=e601]:
          - generic [ref=e602]:
            - generic [ref=e603]:
              - img "ecommerce website products" [ref=e604]
              - heading "Rs. 1000" [level=2] [ref=e605]
              - paragraph [ref=e606]: Green Side Placket Detail T-Shirt
              - generic [ref=e607] [cursor=pointer]:
                - generic [ref=e608]: 
                - text: Add to cart
            - generic [ref=e609]:
              - heading "Rs. 1000" [level=2] [ref=e610]
              - paragraph [ref=e611]: Green Side Placket Detail T-Shirt
              - generic [ref=e612] [cursor=pointer]:
                - generic [ref=e613]: 
                - text: Add to cart
          - list [ref=e615]:
            - listitem [ref=e616]:
              - link " View Product" [ref=e617] [cursor=pointer]:
                - /url: /product_details/29
                - generic [ref=e618]: 
                - text: View Product
        - generic [ref=e620]:
          - generic [ref=e621]:
            - generic [ref=e622]:
              - img "ecommerce website products"
              - heading "Rs. 1500" [level=2] [ref=e623]
              - paragraph [ref=e624]:
                - text: Premium Polo
                - link "T-Shirts" [ref=e625] [cursor=pointer]:
                  - /url: "#"
              - generic [ref=e628] [cursor=pointer]:
                - generic [ref=e629]: 
                - text: Add to cart
            - generic [ref=e630]:
              - heading "Rs. 1500" [level=2] [ref=e631]
              - paragraph [ref=e632]: Premium Polo T-Shirts
              - generic [ref=e633] [cursor=pointer]:
                - generic [ref=e634]: 
                - text: Add to cart
          - list [ref=e636]:
            - listitem [ref=e637]:
              - link " View Product" [ref=e638] [cursor=pointer]:
                - /url: /product_details/30
                - generic [ref=e639]: 
                - text: View Product
        - generic [ref=e641]:
          - generic [ref=e642]:
            - generic [ref=e643]:
              - img "ecommerce website products"
              - heading "Rs. 850" [level=2] [ref=e644]
              - paragraph [ref=e645]: Pure Cotton Neon Green Tshirt
              - generic [ref=e646] [cursor=pointer]:
                - generic [ref=e647]: 
                - text: Add to cart
            - generic [ref=e648]:
              - heading "Rs. 850" [level=2] [ref=e649]
              - paragraph [ref=e650]: Pure Cotton Neon Green Tshirt
              - generic [ref=e651] [cursor=pointer]:
                - generic [ref=e652]: 
                - text: Add to cart
          - list [ref=e654]:
            - listitem [ref=e655]:
              - link " View Product" [ref=e656] [cursor=pointer]:
                - /url: /product_details/31
                - generic [ref=e657]: 
                - text: View Product
        - generic [ref=e659]:
          - generic [ref=e660]:
            - generic [ref=e661]:
              - img "ecommerce website products"
              - heading "Rs. 799" [level=2] [ref=e662]
              - paragraph [ref=e663]: Soft Stretch Jeans
              - generic [ref=e664] [cursor=pointer]:
                - generic [ref=e665]: 
                - text: Add to cart
            - generic [ref=e666]:
              - heading "Rs. 799" [level=2] [ref=e667]
              - paragraph [ref=e668]: Soft Stretch Jeans
              - generic [ref=e669] [cursor=pointer]:
                - generic [ref=e670]: 
                - text: Add to cart
          - list [ref=e672]:
            - listitem [ref=e673]:
              - link " View Product" [ref=e674] [cursor=pointer]:
                - /url: /product_details/33
                - generic [ref=e675]: 
                - text: View Product
        - generic [ref=e677]:
          - generic [ref=e678]:
            - generic [ref=e679]:
              - img "ecommerce website products"
              - heading "Rs. 1200" [level=2] [ref=e680]
              - paragraph [ref=e681]: Regular Fit Straight Jeans
              - generic [ref=e682] [cursor=pointer]:
                - generic [ref=e683]: 
                - text: Add to cart
            - generic [ref=e684]:
              - heading "Rs. 1200" [level=2] [ref=e685]
              - paragraph [ref=e686]: Regular Fit Straight Jeans
              - generic [ref=e687] [cursor=pointer]:
                - generic [ref=e688]: 
                - text: Add to cart
          - list [ref=e690]:
            - listitem [ref=e691]:
              - link " View Product" [ref=e692] [cursor=pointer]:
                - /url: /product_details/35
                - generic [ref=e693]: 
                - text: View Product
        - generic [ref=e695]:
          - generic [ref=e696]:
            - generic [ref=e697]:
              - img "ecommerce website products"
              - heading "Rs. 1400" [level=2] [ref=e698]
              - paragraph [ref=e699]: Grunt Blue Slim Fit Jeans
              - generic [ref=e700] [cursor=pointer]:
                - generic [ref=e701]: 
                - text: Add to cart
            - generic [ref=e702]:
              - heading "Rs. 1400" [level=2] [ref=e703]
              - paragraph [ref=e704]: Grunt Blue Slim Fit Jeans
              - generic [ref=e705] [cursor=pointer]:
                - generic [ref=e706]: 
                - text: Add to cart
          - list [ref=e708]:
            - listitem [ref=e709]:
              - link " View Product" [ref=e710] [cursor=pointer]:
                - /url: /product_details/37
                - generic [ref=e711]: 
                - text: View Product
        - generic [ref=e713]:
          - generic [ref=e714]:
            - generic [ref=e715]:
              - img "ecommerce website products"
              - heading "Rs. 2300" [level=2] [ref=e716]
              - paragraph [ref=e717]: Rose Pink Embroidered Maxi Dress
              - generic [ref=e718] [cursor=pointer]:
                - generic [ref=e719]: 
                - text: Add to cart
            - generic [ref=e720]:
              - heading "Rs. 2300" [level=2] [ref=e721]
              - paragraph [ref=e722]: Rose Pink Embroidered Maxi Dress
              - generic [ref=e723] [cursor=pointer]:
                - generic [ref=e724]: 
                - text: Add to cart
          - list [ref=e726]:
            - listitem [ref=e727]:
              - link " View Product" [ref=e728] [cursor=pointer]:
                - /url: /product_details/38
                - generic [ref=e729]: 
                - text: View Product
        - generic [ref=e731]:
          - generic [ref=e732]:
            - generic [ref=e733]:
              - img "ecommerce website products"
              - heading "Rs. 3000" [level=2] [ref=e734]
              - paragraph [ref=e735]: Cotton Silk Hand Block Print Saree
              - generic [ref=e736] [cursor=pointer]:
                - generic [ref=e737]: 
                - text: Add to cart
            - generic [ref=e738]:
              - heading "Rs. 3000" [level=2] [ref=e739]
              - paragraph [ref=e740]: Cotton Silk Hand Block Print Saree
              - generic [ref=e741] [cursor=pointer]:
                - generic [ref=e742]: 
                - text: Add to cart
          - list [ref=e744]:
            - listitem [ref=e745]:
              - link " View Product" [ref=e746] [cursor=pointer]:
                - /url: /product_details/39
                - generic [ref=e747]: 
                - text: View Product
        - generic [ref=e749]:
          - generic [ref=e750]:
            - generic [ref=e751]:
              - img "ecommerce website products"
              - heading "Rs. 3500" [level=2] [ref=e752]
              - paragraph [ref=e753]: Rust Red Linen Saree
              - generic [ref=e754] [cursor=pointer]:
                - generic [ref=e755]: 
                - text: Add to cart
            - generic [ref=e756]:
              - heading "Rs. 3500" [level=2] [ref=e757]
              - paragraph [ref=e758]: Rust Red Linen Saree
              - generic [ref=e759] [cursor=pointer]:
                - generic [ref=e760]: 
                - text: Add to cart
          - list [ref=e762]:
            - listitem [ref=e763]:
              - link " View Product" [ref=e764] [cursor=pointer]:
                - /url: /product_details/40
                - generic [ref=e765]: 
                - text: View Product
        - generic [ref=e767]:
          - generic [ref=e768]:
            - generic [ref=e769]:
              - img "ecommerce website products"
              - heading "Rs. 5000" [level=2] [ref=e770]
              - paragraph [ref=e771]: Beautiful Peacock Blue Cotton Linen Saree
              - generic [ref=e772] [cursor=pointer]:
                - generic [ref=e773]: 
                - text: Add to cart
            - generic [ref=e774]:
              - heading "Rs. 5000" [level=2] [ref=e775]
              - paragraph [ref=e776]: Beautiful Peacock Blue Cotton Linen Saree
              - generic [ref=e777] [cursor=pointer]:
                - generic [ref=e778]: 
                - text: Add to cart
          - list [ref=e780]:
            - listitem [ref=e781]:
              - link " View Product" [ref=e782] [cursor=pointer]:
                - /url: /product_details/41
                - generic [ref=e783]: 
                - text: View Product
        - generic [ref=e785]:
          - generic [ref=e786]:
            - generic [ref=e787]:
              - img "ecommerce website products"
              - heading "Rs. 1400" [level=2] [ref=e788]
              - paragraph [ref=e789]: Lace Top For Women
              - generic [ref=e790] [cursor=pointer]:
                - generic [ref=e791]: 
                - text: Add to cart
            - generic [ref=e792]:
              - heading "Rs. 1400" [level=2] [ref=e793]
              - paragraph [ref=e794]: Lace Top For Women
              - generic [ref=e795] [cursor=pointer]:
                - generic [ref=e796]: 
                - text: Add to cart
          - list [ref=e798]:
            - listitem [ref=e799]:
              - link " View Product" [ref=e800] [cursor=pointer]:
                - /url: /product_details/42
                - generic [ref=e801]: 
                - text: View Product
        - generic [ref=e803]:
          - generic [ref=e804]:
            - generic [ref=e805]:
              - img "ecommerce website products"
              - heading "Rs. 1389" [level=2] [ref=e806]
              - paragraph [ref=e807]: GRAPHIC DESIGN MEN T SHIRT - BLUE
              - generic [ref=e808] [cursor=pointer]:
                - generic [ref=e809]: 
                - text: Add to cart
            - generic [ref=e810]:
              - heading "Rs. 1389" [level=2] [ref=e811]
              - paragraph [ref=e812]: GRAPHIC DESIGN MEN T SHIRT - BLUE
              - generic [ref=e813] [cursor=pointer]:
                - generic [ref=e814]: 
                - text: Add to cart
          - list [ref=e816]:
            - listitem [ref=e817]:
              - link " View Product" [ref=e818] [cursor=pointer]:
                - /url: /product_details/43
                - generic [ref=e819]: 
                - text: View Product
      - generic [ref=e820]:
        - heading "recommended items" [level=2] [ref=e821]
        - generic [ref=e822]:
          - generic [ref=e823]:
            - text:   
            - generic:
              - generic [ref=e827]:
                - img "ecommerce website products" [ref=e828]
                - heading "Rs. 1500" [level=2] [ref=e829]
                - paragraph [ref=e830]: Stylish Dress
                - generic [ref=e831] [cursor=pointer]:
                  - generic [ref=e832]: 
                  - text: Add to cart
              - generic [ref=e836]:
                - img "ecommerce website products" [ref=e837]
                - heading "Rs. 600" [level=2] [ref=e838]
                - paragraph [ref=e839]: Winter Top
                - generic [ref=e840] [cursor=pointer]:
                  - generic [ref=e841]: 
                  - text: Add to cart
              - generic [ref=e845]:
                - img "ecommerce website products" [ref=e846]
                - heading "Rs. 400" [level=2] [ref=e847]
                - paragraph [ref=e848]: Summer White Top
                - generic [ref=e849] [cursor=pointer]:
                  - generic [ref=e850]: 
                  - text: Add to cart
          - link "" [ref=e851] [cursor=pointer]:
            - /url: "#recommended-item-carousel"
          - link "" [ref=e853] [cursor=pointer]:
            - /url: "#recommended-item-carousel"
  - insertion [ref=e856]
  - contentinfo [ref=e858]:
    - generic [ref=e863]:
      - heading "Subscription" [level=2] [ref=e864]
      - generic [ref=e865]:
        - textbox "Your email address" [ref=e866]
        - button "" [ref=e867] [cursor=pointer]
        - paragraph [ref=e869]: Get the most recent updates from our site and be updated your self...
    - paragraph [ref=e873]: Copyright © 2021 All rights reserved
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
      |                       ^ Error: locator.click: Error: strict mode violation: getByRole('link', { name: /Test Cases/i }) resolved to 2 elements:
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