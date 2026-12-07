# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: UI\HomeTest.spec.ts >> Automation Exercise - Home Page Test Suite >> TC13 - Verify Navigation to Login Page
- Location: tests\UI\HomeTest.spec.ts:134:5

# Error details

```
TimeoutError: locator.click: Timeout 15000ms exceeded.
Call log:
  - waiting for getByRole('link', { name: 'Signup or Login' })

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
          - paragraph [ref=e50]: All QA engineers can use this website for automation practice and API testing either they are at beginner or advance level. This is for everybody to help them brush up their automation skills.
          - link [ref=e51] [cursor=pointer]:
            - /url: /test_cases
            - button "Test Cases" [ref=e52]
          - link [ref=e53] [cursor=pointer]:
            - /url: /api_list
            - button "APIs list for practice" [ref=e54]
        - img "demo website for practice" [ref=e56]
    - link "" [ref=e57] [cursor=pointer]:
      - /url: "#slider-carousel"
    - link "" [ref=e59] [cursor=pointer]:
      - /url: "#slider-carousel"
  - generic [ref=e63]:
    - generic [ref=e65]:
      - heading "Category" [level=2] [ref=e66]
      - generic [ref=e67]:
        - heading [level=4] [ref=e70]:
          - link " Women" [ref=e71] [cursor=pointer]:
            - /url: "#Women"
            - generic [ref=e72]: 
            - text: Women
        - heading [level=4] [ref=e76]:
          - link " Men" [ref=e77] [cursor=pointer]:
            - /url: "#Men"
            - generic [ref=e78]: 
            - text: Men
        - heading [level=4] [ref=e82]:
          - link " Kids" [ref=e83] [cursor=pointer]:
            - /url: "#Kids"
            - generic [ref=e84]: 
            - text: Kids
      - generic:
        - insertion:
          - generic:
            - iframe
      - generic [ref=e86]:
        - heading "Brands" [level=2] [ref=e87]
        - list [ref=e89]:
          - listitem [ref=e90]:
            - link "(6) Polo" [ref=e91] [cursor=pointer]:
              - /url: /brand_products/Polo
              - generic [ref=e92]: (6)
              - text: Polo
          - listitem [ref=e93]:
            - link "(5) H&M" [ref=e94] [cursor=pointer]:
              - /url: /brand_products/H&M
              - generic [ref=e95]: (5)
              - text: H&M
          - listitem [ref=e96]:
            - link "(5) Madame" [ref=e97] [cursor=pointer]:
              - /url: /brand_products/Madame
              - generic [ref=e98]: (5)
              - text: Madame
          - listitem [ref=e99]:
            - link "(3) Mast & Harbour" [ref=e100] [cursor=pointer]:
              - /url: /brand_products/Mast & Harbour
              - generic [ref=e101]: (3)
              - text: Mast & Harbour
          - listitem [ref=e102]:
            - link "(4) Babyhug" [ref=e103] [cursor=pointer]:
              - /url: /brand_products/Babyhug
              - generic [ref=e104]: (4)
              - text: Babyhug
          - listitem [ref=e105]:
            - link "(3) Allen Solly Junior" [ref=e106] [cursor=pointer]:
              - /url: /brand_products/Allen Solly Junior
              - generic [ref=e107]: (3)
              - text: Allen Solly Junior
          - listitem [ref=e108]:
            - link "(3) Kookie Kids" [ref=e109] [cursor=pointer]:
              - /url: /brand_products/Kookie Kids
              - generic [ref=e110]: (3)
              - text: Kookie Kids
          - listitem [ref=e111]:
            - link "(5) Biba" [ref=e112] [cursor=pointer]:
              - /url: /brand_products/Biba
              - generic [ref=e113]: (5)
              - text: Biba
    - generic [ref=e114]:
      - generic [ref=e115]:
        - heading "Features Items" [level=2] [ref=e116]
        - generic [ref=e118]:
          - generic [ref=e119]:
            - generic [ref=e120]:
              - img "ecommerce website products" [ref=e121]
              - heading "Rs. 500" [level=2] [ref=e122]
              - paragraph [ref=e123]: Blue Top
              - generic [ref=e124] [cursor=pointer]:
                - generic [ref=e125]: 
                - text: Add to cart
            - generic [ref=e126]:
              - heading "Rs. 500" [level=2] [ref=e127]
              - paragraph [ref=e128]: Blue Top
              - generic [ref=e129] [cursor=pointer]:
                - generic [ref=e130]: 
                - text: Add to cart
          - list [ref=e132]:
            - listitem [ref=e133]:
              - link " View Product" [ref=e134] [cursor=pointer]:
                - /url: /product_details/1
                - generic [ref=e135]: 
                - text: View Product
        - generic [ref=e137]:
          - generic [ref=e138]:
            - generic [ref=e139]:
              - img "ecommerce website products" [ref=e140]
              - heading "Rs. 400" [level=2] [ref=e141]
              - paragraph [ref=e142]:
                - text: Men
                - link "Tshirt" [ref=e143] [cursor=pointer]:
                  - /url: "#"
                - link "Shop T-Shirts" [ref=e146] [cursor=pointer]
              - generic [ref=e150] [cursor=pointer]:
                - generic [ref=e151]: 
                - text: Add to cart
            - generic [ref=e152]:
              - heading "Rs. 400" [level=2] [ref=e153]
              - paragraph [ref=e154]: Men Tshirt
              - generic [ref=e155] [cursor=pointer]:
                - generic [ref=e156]: 
                - text: Add to cart
          - list [ref=e158]:
            - listitem [ref=e159]:
              - link " View Product" [ref=e160] [cursor=pointer]:
                - /url: /product_details/2
                - generic [ref=e161]: 
                - text: View Product
        - generic [ref=e163]:
          - generic [ref=e164]:
            - generic [ref=e165]:
              - img "ecommerce website products" [ref=e166]
              - heading "Rs. 1000" [level=2] [ref=e167]
              - paragraph [ref=e168]: Sleeveless Dress
              - generic [ref=e169] [cursor=pointer]:
                - generic [ref=e170]: 
                - text: Add to cart
            - generic [ref=e171]:
              - heading "Rs. 1000" [level=2] [ref=e172]
              - paragraph [ref=e173]: Sleeveless Dress
              - generic [ref=e174] [cursor=pointer]:
                - generic [ref=e175]: 
                - text: Add to cart
          - list [ref=e177]:
            - listitem [ref=e178]:
              - link " View Product" [ref=e179] [cursor=pointer]:
                - /url: /product_details/3
                - generic [ref=e180]: 
                - text: View Product
        - generic [ref=e182]:
          - generic [ref=e183]:
            - generic [ref=e184]:
              - img "ecommerce website products" [ref=e185]
              - heading "Rs. 1500" [level=2] [ref=e186]
              - paragraph [ref=e187]: Stylish Dress
              - generic [ref=e188] [cursor=pointer]:
                - generic [ref=e189]: 
                - text: Add to cart
            - generic [ref=e190]:
              - heading "Rs. 1500" [level=2] [ref=e191]
              - paragraph [ref=e192]: Stylish Dress
              - generic [ref=e193] [cursor=pointer]:
                - generic [ref=e194]: 
                - text: Add to cart
          - list [ref=e196]:
            - listitem [ref=e197]:
              - link " View Product" [ref=e198] [cursor=pointer]:
                - /url: /product_details/4
                - generic [ref=e199]: 
                - text: View Product
        - generic [ref=e201]:
          - generic [ref=e202]:
            - generic [ref=e203]:
              - img "ecommerce website products" [ref=e204]
              - heading "Rs. 600" [level=2] [ref=e205]
              - paragraph [ref=e206]: Winter Top
              - generic [ref=e207] [cursor=pointer]:
                - generic [ref=e208]: 
                - text: Add to cart
            - generic [ref=e209]:
              - heading "Rs. 600" [level=2] [ref=e210]
              - paragraph [ref=e211]: Winter Top
              - generic [ref=e212] [cursor=pointer]:
                - generic [ref=e213]: 
                - text: Add to cart
          - list [ref=e215]:
            - listitem [ref=e216]:
              - link " View Product" [ref=e217] [cursor=pointer]:
                - /url: /product_details/5
                - generic [ref=e218]: 
                - text: View Product
        - generic [ref=e220]:
          - generic [ref=e221]:
            - generic [ref=e222]:
              - img "ecommerce website products" [ref=e223]
              - heading "Rs. 400" [level=2] [ref=e224]
              - paragraph [ref=e225]: Summer White Top
              - generic [ref=e226] [cursor=pointer]:
                - generic [ref=e227]: 
                - text: Add to cart
            - generic [ref=e228]:
              - heading "Rs. 400" [level=2] [ref=e229]
              - paragraph [ref=e230]: Summer White Top
              - generic [ref=e231] [cursor=pointer]:
                - generic [ref=e232]: 
                - text: Add to cart
          - list [ref=e234]:
            - listitem [ref=e235]:
              - link " View Product" [ref=e236] [cursor=pointer]:
                - /url: /product_details/6
                - generic [ref=e237]: 
                - text: View Product
        - generic [ref=e239]:
          - generic [ref=e240]:
            - generic [ref=e241]:
              - img "ecommerce website products" [ref=e242]
              - heading "Rs. 1000" [level=2] [ref=e243]
              - paragraph [ref=e244]: Madame Top For Women
              - generic [ref=e245] [cursor=pointer]:
                - generic [ref=e246]: 
                - text: Add to cart
            - generic [ref=e247]:
              - heading "Rs. 1000" [level=2] [ref=e248]
              - paragraph [ref=e249]: Madame Top For Women
              - generic [ref=e250] [cursor=pointer]:
                - generic [ref=e251]: 
                - text: Add to cart
          - list [ref=e253]:
            - listitem [ref=e254]:
              - link " View Product" [ref=e255] [cursor=pointer]:
                - /url: /product_details/7
                - generic [ref=e256]: 
                - text: View Product
        - generic [ref=e258]:
          - generic [ref=e259]:
            - generic [ref=e260]:
              - img "ecommerce website products" [ref=e261]
              - heading "Rs. 700" [level=2] [ref=e262]
              - paragraph [ref=e263]: Fancy Green Top
              - generic [ref=e264] [cursor=pointer]:
                - generic [ref=e265]: 
                - text: Add to cart
            - generic [ref=e266]:
              - heading "Rs. 700" [level=2] [ref=e267]
              - paragraph [ref=e268]: Fancy Green Top
              - generic [ref=e269] [cursor=pointer]:
                - generic [ref=e270]: 
                - text: Add to cart
          - list [ref=e272]:
            - listitem [ref=e273]:
              - link " View Product" [ref=e274] [cursor=pointer]:
                - /url: /product_details/8
                - generic [ref=e275]: 
                - text: View Product
        - generic [ref=e277]:
          - generic [ref=e278]:
            - generic [ref=e279]:
              - img "ecommerce website products" [ref=e280]
              - heading "Rs. 499" [level=2] [ref=e281]
              - paragraph [ref=e282]: Sleeves Printed Top - White
              - generic [ref=e283] [cursor=pointer]:
                - generic [ref=e284]: 
                - text: Add to cart
            - generic [ref=e285]:
              - heading "Rs. 499" [level=2] [ref=e286]
              - paragraph [ref=e287]: Sleeves Printed Top - White
              - generic [ref=e288] [cursor=pointer]:
                - generic [ref=e289]: 
                - text: Add to cart
          - list [ref=e291]:
            - listitem [ref=e292]:
              - link " View Product" [ref=e293] [cursor=pointer]:
                - /url: /product_details/11
                - generic [ref=e294]: 
                - text: View Product
        - generic [ref=e296]:
          - generic [ref=e297]:
            - generic [ref=e298]:
              - img "ecommerce website products" [ref=e299]
              - heading "Rs. 359" [level=2] [ref=e300]
              - paragraph [ref=e301]: Half Sleeves Top Schiffli Detailing - Pink
              - generic [ref=e302] [cursor=pointer]:
                - generic [ref=e303]: 
                - text: Add to cart
            - generic [ref=e304]:
              - heading "Rs. 359" [level=2] [ref=e305]
              - paragraph [ref=e306]: Half Sleeves Top Schiffli Detailing - Pink
              - generic [ref=e307] [cursor=pointer]:
                - generic [ref=e308]: 
                - text: Add to cart
          - list [ref=e310]:
            - listitem [ref=e311]:
              - link " View Product" [ref=e312] [cursor=pointer]:
                - /url: /product_details/12
                - generic [ref=e313]: 
                - text: View Product
        - generic [ref=e315]:
          - generic [ref=e316]:
            - generic [ref=e317]:
              - img "ecommerce website products" [ref=e318]
              - heading "Rs. 278" [level=2] [ref=e319]
              - paragraph [ref=e320]: Frozen Tops For Kids
              - generic [ref=e321] [cursor=pointer]:
                - generic [ref=e322]: 
                - text: Add to cart
            - generic [ref=e323]:
              - heading "Rs. 278" [level=2] [ref=e324]
              - paragraph [ref=e325]: Frozen Tops For Kids
              - generic [ref=e326] [cursor=pointer]:
                - generic [ref=e327]: 
                - text: Add to cart
          - list [ref=e329]:
            - listitem [ref=e330]:
              - link " View Product" [ref=e331] [cursor=pointer]:
                - /url: /product_details/13
                - generic [ref=e332]: 
                - text: View Product
        - generic [ref=e334]:
          - generic [ref=e335]:
            - generic [ref=e336]:
              - img "ecommerce website products" [ref=e337]
              - heading "Rs. 679" [level=2] [ref=e338]
              - paragraph [ref=e339]: Full Sleeves Top Cherry - Pink
              - generic [ref=e340] [cursor=pointer]:
                - generic [ref=e341]: 
                - text: Add to cart
            - generic [ref=e342]:
              - heading "Rs. 679" [level=2] [ref=e343]
              - paragraph [ref=e344]: Full Sleeves Top Cherry - Pink
              - generic [ref=e345] [cursor=pointer]:
                - generic [ref=e346]: 
                - text: Add to cart
          - list [ref=e348]:
            - listitem [ref=e349]:
              - link " View Product" [ref=e350] [cursor=pointer]:
                - /url: /product_details/14
                - generic [ref=e351]: 
                - text: View Product
        - generic [ref=e353]:
          - generic [ref=e354]:
            - generic [ref=e355]:
              - img "ecommerce website products" [ref=e356]
              - heading "Rs. 315" [level=2] [ref=e357]
              - paragraph [ref=e358]: Printed Off Shoulder Top - White
              - generic [ref=e359] [cursor=pointer]:
                - generic [ref=e360]: 
                - text: Add to cart
            - generic [ref=e361]:
              - heading "Rs. 315" [level=2] [ref=e362]
              - paragraph [ref=e363]: Printed Off Shoulder Top - White
              - generic [ref=e364] [cursor=pointer]:
                - generic [ref=e365]: 
                - text: Add to cart
          - list [ref=e367]:
            - listitem [ref=e368]:
              - link " View Product" [ref=e369] [cursor=pointer]:
                - /url: /product_details/15
                - generic [ref=e370]: 
                - text: View Product
        - generic [ref=e372]:
          - generic [ref=e373]:
            - generic [ref=e374]:
              - img "ecommerce website products" [ref=e375]
              - heading "Rs. 478" [level=2] [ref=e376]
              - paragraph [ref=e377]: Sleeves Top and Short - Blue & Pink
              - generic [ref=e378] [cursor=pointer]:
                - generic [ref=e379]: 
                - text: Add to cart
            - generic [ref=e380]:
              - heading "Rs. 478" [level=2] [ref=e381]
              - paragraph [ref=e382]: Sleeves Top and Short - Blue & Pink
              - generic [ref=e383] [cursor=pointer]:
                - generic [ref=e384]: 
                - text: Add to cart
          - list [ref=e386]:
            - listitem [ref=e387]:
              - link " View Product" [ref=e388] [cursor=pointer]:
                - /url: /product_details/16
                - generic [ref=e389]: 
                - text: View Product
        - generic [ref=e391]:
          - generic [ref=e392]:
            - generic [ref=e393]:
              - img "ecommerce website products" [ref=e394]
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
              - img "ecommerce website products" [ref=e413]
              - heading "Rs. 1050" [level=2] [ref=e414]
              - paragraph [ref=e415]: Sleeveless Unicorn Patch Gown - Pink
              - generic [ref=e416] [cursor=pointer]:
                - generic [ref=e417]: 
                - text: Add to cart
            - generic [ref=e418]:
              - heading "Rs. 1050" [level=2] [ref=e419]
              - paragraph [ref=e420]: Sleeveless Unicorn Patch Gown - Pink
              - generic [ref=e421] [cursor=pointer]:
                - generic [ref=e422]: 
                - text: Add to cart
          - list [ref=e424]:
            - listitem [ref=e425]:
              - link " View Product" [ref=e426] [cursor=pointer]:
                - /url: /product_details/19
                - generic [ref=e427]: 
                - text: View Product
        - generic [ref=e429]:
          - generic [ref=e430]:
            - generic [ref=e431]:
              - img "ecommerce website products" [ref=e432]
              - heading "Rs. 1190" [level=2] [ref=e433]
              - paragraph [ref=e434]: Cotton Mull Embroidered Dress
              - generic [ref=e435] [cursor=pointer]:
                - generic [ref=e436]: 
                - text: Add to cart
            - generic [ref=e437]:
              - heading "Rs. 1190" [level=2] [ref=e438]
              - paragraph [ref=e439]: Cotton Mull Embroidered Dress
              - generic [ref=e440] [cursor=pointer]:
                - generic [ref=e441]: 
                - text: Add to cart
          - list [ref=e443]:
            - listitem [ref=e444]:
              - link " View Product" [ref=e445] [cursor=pointer]:
                - /url: /product_details/20
                - generic [ref=e446]: 
                - text: View Product
        - generic [ref=e448]:
          - generic [ref=e449]:
            - generic [ref=e450]:
              - img "ecommerce website products" [ref=e451]
              - heading "Rs. 1530" [level=2] [ref=e452]
              - paragraph [ref=e453]: Blue Cotton Indie Mickey Dress
              - generic [ref=e454] [cursor=pointer]:
                - generic [ref=e455]: 
                - text: Add to cart
            - generic [ref=e456]:
              - heading "Rs. 1530" [level=2] [ref=e457]
              - paragraph [ref=e458]: Blue Cotton Indie Mickey Dress
              - generic [ref=e459] [cursor=pointer]:
                - generic [ref=e460]: 
                - text: Add to cart
          - list [ref=e462]:
            - listitem [ref=e463]:
              - link " View Product" [ref=e464] [cursor=pointer]:
                - /url: /product_details/21
                - generic [ref=e465]: 
                - text: View Product
        - generic [ref=e467]:
          - generic [ref=e468]:
            - generic [ref=e469]:
              - img "ecommerce website products" [ref=e470]
              - heading "Rs. 1600" [level=2] [ref=e471]
              - paragraph [ref=e472]: Long Maxi Tulle Fancy Dress Up Outfits -Pink
              - generic [ref=e473] [cursor=pointer]:
                - generic [ref=e474]: 
                - text: Add to cart
            - generic [ref=e475]:
              - heading "Rs. 1600" [level=2] [ref=e476]
              - paragraph [ref=e477]: Long Maxi Tulle Fancy Dress Up Outfits -Pink
              - generic [ref=e478] [cursor=pointer]:
                - generic [ref=e479]: 
                - text: Add to cart
          - list [ref=e481]:
            - listitem [ref=e482]:
              - link " View Product" [ref=e483] [cursor=pointer]:
                - /url: /product_details/22
                - generic [ref=e484]: 
                - text: View Product
        - generic [ref=e486]:
          - generic [ref=e487]:
            - generic [ref=e488]:
              - img "ecommerce website products" [ref=e489]
              - heading "Rs. 1100" [level=2] [ref=e490]
              - paragraph [ref=e491]: Sleeveless Unicorn Print Fit & Flare Net Dress - Multi
              - generic [ref=e492] [cursor=pointer]:
                - generic [ref=e493]: 
                - text: Add to cart
            - generic [ref=e494]:
              - heading "Rs. 1100" [level=2] [ref=e495]
              - paragraph [ref=e496]: Sleeveless Unicorn Print Fit & Flare Net Dress - Multi
              - generic [ref=e497] [cursor=pointer]:
                - generic [ref=e498]: 
                - text: Add to cart
          - list [ref=e500]:
            - listitem [ref=e501]:
              - link " View Product" [ref=e502] [cursor=pointer]:
                - /url: /product_details/23
                - generic [ref=e503]: 
                - text: View Product
        - generic [ref=e505]:
          - generic [ref=e506]:
            - generic [ref=e507]:
              - img "ecommerce website products" [ref=e508]
              - heading "Rs. 849" [level=2] [ref=e509]
              - paragraph [ref=e510]: Colour Blocked Shirt – Sky Blue
              - generic [ref=e511] [cursor=pointer]:
                - generic [ref=e512]: 
                - text: Add to cart
            - generic [ref=e513]:
              - heading "Rs. 849" [level=2] [ref=e514]
              - paragraph [ref=e515]: Colour Blocked Shirt – Sky Blue
              - generic [ref=e516] [cursor=pointer]:
                - generic [ref=e517]: 
                - text: Add to cart
          - list [ref=e519]:
            - listitem [ref=e520]:
              - link " View Product" [ref=e521] [cursor=pointer]:
                - /url: /product_details/24
                - generic [ref=e522]: 
                - text: View Product
        - generic [ref=e524]:
          - generic [ref=e525]:
            - generic [ref=e526]:
              - img "ecommerce website products" [ref=e527]
              - heading "Rs. 1299" [level=2] [ref=e528]
              - paragraph [ref=e529]:
                - text: Pure Cotton V-Neck
                - link "T-Shirt" [ref=e530] [cursor=pointer]:
                  - /url: "#"
              - generic [ref=e533] [cursor=pointer]:
                - generic [ref=e534]: 
                - text: Add to cart
            - generic [ref=e535]:
              - heading "Rs. 1299" [level=2] [ref=e536]
              - paragraph [ref=e537]: Pure Cotton V-Neck T-Shirt
              - generic [ref=e538] [cursor=pointer]:
                - generic [ref=e539]: 
                - text: Add to cart
          - list [ref=e541]:
            - listitem [ref=e542]:
              - link " View Product" [ref=e543] [cursor=pointer]:
                - /url: /product_details/28
                - generic [ref=e544]: 
                - text: View Product
        - generic [ref=e546]:
          - generic [ref=e547]:
            - generic [ref=e548]:
              - img "ecommerce website products" [ref=e549]
              - heading "Rs. 1000" [level=2] [ref=e550]
              - paragraph [ref=e551]: Green Side Placket Detail T-Shirt
              - generic [ref=e552] [cursor=pointer]:
                - generic [ref=e553]: 
                - text: Add to cart
            - generic [ref=e554]:
              - heading "Rs. 1000" [level=2] [ref=e555]
              - paragraph [ref=e556]: Green Side Placket Detail T-Shirt
              - generic [ref=e557] [cursor=pointer]:
                - generic [ref=e558]: 
                - text: Add to cart
          - list [ref=e560]:
            - listitem [ref=e561]:
              - link " View Product" [ref=e562] [cursor=pointer]:
                - /url: /product_details/29
                - generic [ref=e563]: 
                - text: View Product
        - generic [ref=e565]:
          - generic [ref=e566]:
            - generic [ref=e567]:
              - img "ecommerce website products" [ref=e568]
              - heading "Rs. 1500" [level=2] [ref=e569]
              - paragraph [ref=e570]:
                - text: Premium Polo
                - link "T-Shirts" [ref=e571] [cursor=pointer]:
                  - /url: "#"
              - generic [ref=e574] [cursor=pointer]:
                - generic [ref=e575]: 
                - text: Add to cart
            - generic [ref=e576]:
              - heading "Rs. 1500" [level=2] [ref=e577]
              - paragraph [ref=e578]: Premium Polo T-Shirts
              - generic [ref=e579] [cursor=pointer]:
                - generic [ref=e580]: 
                - text: Add to cart
          - list [ref=e582]:
            - listitem [ref=e583]:
              - link " View Product" [ref=e584] [cursor=pointer]:
                - /url: /product_details/30
                - generic [ref=e585]: 
                - text: View Product
        - generic [ref=e587]:
          - generic [ref=e588]:
            - generic [ref=e589]:
              - img "ecommerce website products" [ref=e590]
              - heading "Rs. 850" [level=2] [ref=e591]
              - paragraph [ref=e592]: Pure Cotton Neon Green Tshirt
              - generic [ref=e593] [cursor=pointer]:
                - generic [ref=e594]: 
                - text: Add to cart
            - generic [ref=e595]:
              - heading "Rs. 850" [level=2] [ref=e596]
              - paragraph [ref=e597]: Pure Cotton Neon Green Tshirt
              - generic [ref=e598] [cursor=pointer]:
                - generic [ref=e599]: 
                - text: Add to cart
          - list [ref=e601]:
            - listitem [ref=e602]:
              - link " View Product" [ref=e603] [cursor=pointer]:
                - /url: /product_details/31
                - generic [ref=e604]: 
                - text: View Product
        - generic [ref=e606]:
          - generic [ref=e607]:
            - generic [ref=e608]:
              - img "ecommerce website products" [ref=e609]
              - heading "Rs. 799" [level=2] [ref=e610]
              - paragraph [ref=e611]: Soft Stretch Jeans
              - generic [ref=e612] [cursor=pointer]:
                - generic [ref=e613]: 
                - text: Add to cart
            - generic [ref=e614]:
              - heading "Rs. 799" [level=2] [ref=e615]
              - paragraph [ref=e616]: Soft Stretch Jeans
              - generic [ref=e617] [cursor=pointer]:
                - generic [ref=e618]: 
                - text: Add to cart
          - list [ref=e620]:
            - listitem [ref=e621]:
              - link " View Product" [ref=e622] [cursor=pointer]:
                - /url: /product_details/33
                - generic [ref=e623]: 
                - text: View Product
        - generic [ref=e625]:
          - generic [ref=e626]:
            - generic [ref=e627]:
              - img "ecommerce website products" [ref=e628]
              - heading "Rs. 1200" [level=2] [ref=e629]
              - paragraph [ref=e630]: Regular Fit Straight Jeans
              - generic [ref=e631] [cursor=pointer]:
                - generic [ref=e632]: 
                - text: Add to cart
            - generic [ref=e633]:
              - heading "Rs. 1200" [level=2] [ref=e634]
              - paragraph [ref=e635]: Regular Fit Straight Jeans
              - generic [ref=e636] [cursor=pointer]:
                - generic [ref=e637]: 
                - text: Add to cart
          - list [ref=e639]:
            - listitem [ref=e640]:
              - link " View Product" [ref=e641] [cursor=pointer]:
                - /url: /product_details/35
                - generic [ref=e642]: 
                - text: View Product
        - generic [ref=e644]:
          - generic [ref=e645]:
            - generic [ref=e646]:
              - img "ecommerce website products" [ref=e647]
              - heading "Rs. 1400" [level=2] [ref=e648]
              - paragraph [ref=e649]: Grunt Blue Slim Fit Jeans
              - generic [ref=e650] [cursor=pointer]:
                - generic [ref=e651]: 
                - text: Add to cart
            - generic [ref=e652]:
              - heading "Rs. 1400" [level=2] [ref=e653]
              - paragraph [ref=e654]: Grunt Blue Slim Fit Jeans
              - generic [ref=e655] [cursor=pointer]:
                - generic [ref=e656]: 
                - text: Add to cart
          - list [ref=e658]:
            - listitem [ref=e659]:
              - link " View Product" [ref=e660] [cursor=pointer]:
                - /url: /product_details/37
                - generic [ref=e661]: 
                - text: View Product
        - generic [ref=e663]:
          - generic [ref=e664]:
            - generic [ref=e665]:
              - img "ecommerce website products" [ref=e666]
              - heading "Rs. 2300" [level=2] [ref=e667]
              - paragraph [ref=e668]: Rose Pink Embroidered Maxi Dress
              - generic [ref=e669] [cursor=pointer]:
                - generic [ref=e670]: 
                - text: Add to cart
            - generic [ref=e671]:
              - heading "Rs. 2300" [level=2] [ref=e672]
              - paragraph [ref=e673]: Rose Pink Embroidered Maxi Dress
              - generic [ref=e674] [cursor=pointer]:
                - generic [ref=e675]: 
                - text: Add to cart
          - list [ref=e677]:
            - listitem [ref=e678]:
              - link " View Product" [ref=e679] [cursor=pointer]:
                - /url: /product_details/38
                - generic [ref=e680]: 
                - text: View Product
        - generic [ref=e682]:
          - generic [ref=e683]:
            - generic [ref=e684]:
              - img "ecommerce website products" [ref=e685]
              - heading "Rs. 3000" [level=2] [ref=e686]
              - paragraph [ref=e687]: Cotton Silk Hand Block Print Saree
              - generic [ref=e688] [cursor=pointer]:
                - generic [ref=e689]: 
                - text: Add to cart
            - generic [ref=e690]:
              - heading "Rs. 3000" [level=2] [ref=e691]
              - paragraph [ref=e692]: Cotton Silk Hand Block Print Saree
              - generic [ref=e693] [cursor=pointer]:
                - generic [ref=e694]: 
                - text: Add to cart
          - list [ref=e696]:
            - listitem [ref=e697]:
              - link " View Product" [ref=e698] [cursor=pointer]:
                - /url: /product_details/39
                - generic [ref=e699]: 
                - text: View Product
        - generic [ref=e701]:
          - generic [ref=e702]:
            - generic [ref=e703]:
              - img "ecommerce website products" [ref=e704]
              - heading "Rs. 3500" [level=2] [ref=e705]
              - paragraph [ref=e706]: Rust Red Linen Saree
              - generic [ref=e707] [cursor=pointer]:
                - generic [ref=e708]: 
                - text: Add to cart
            - generic [ref=e709]:
              - heading "Rs. 3500" [level=2] [ref=e710]
              - paragraph [ref=e711]: Rust Red Linen Saree
              - generic [ref=e712] [cursor=pointer]:
                - generic [ref=e713]: 
                - text: Add to cart
          - list [ref=e715]:
            - listitem [ref=e716]:
              - link " View Product" [ref=e717] [cursor=pointer]:
                - /url: /product_details/40
                - generic [ref=e718]: 
                - text: View Product
        - generic [ref=e720]:
          - generic [ref=e721]:
            - generic [ref=e722]:
              - img "ecommerce website products" [ref=e723]
              - heading "Rs. 5000" [level=2] [ref=e724]
              - paragraph [ref=e725]: Beautiful Peacock Blue Cotton Linen Saree
              - generic [ref=e726] [cursor=pointer]:
                - generic [ref=e727]: 
                - text: Add to cart
            - generic [ref=e728]:
              - heading "Rs. 5000" [level=2] [ref=e729]
              - paragraph [ref=e730]: Beautiful Peacock Blue Cotton Linen Saree
              - generic [ref=e731] [cursor=pointer]:
                - generic [ref=e732]: 
                - text: Add to cart
          - list [ref=e734]:
            - listitem [ref=e735]:
              - link " View Product" [ref=e736] [cursor=pointer]:
                - /url: /product_details/41
                - generic [ref=e737]: 
                - text: View Product
        - generic [ref=e739]:
          - generic [ref=e740]:
            - generic [ref=e741]:
              - img "ecommerce website products" [ref=e742]
              - heading "Rs. 1400" [level=2] [ref=e743]
              - paragraph [ref=e744]: Lace Top For Women
              - generic [ref=e745] [cursor=pointer]:
                - generic [ref=e746]: 
                - text: Add to cart
            - generic [ref=e747]:
              - heading "Rs. 1400" [level=2] [ref=e748]
              - paragraph [ref=e749]: Lace Top For Women
              - generic [ref=e750] [cursor=pointer]:
                - generic [ref=e751]: 
                - text: Add to cart
          - list [ref=e753]:
            - listitem [ref=e754]:
              - link " View Product" [ref=e755] [cursor=pointer]:
                - /url: /product_details/42
                - generic [ref=e756]: 
                - text: View Product
        - generic [ref=e758]:
          - generic [ref=e759]:
            - generic [ref=e760]:
              - img "ecommerce website products" [ref=e761]
              - heading "Rs. 1389" [level=2] [ref=e762]
              - paragraph [ref=e763]: GRAPHIC DESIGN MEN T SHIRT - BLUE
              - generic [ref=e764] [cursor=pointer]:
                - generic [ref=e765]: 
                - text: Add to cart
            - generic [ref=e766]:
              - heading "Rs. 1389" [level=2] [ref=e767]
              - paragraph [ref=e768]: GRAPHIC DESIGN MEN T SHIRT - BLUE
              - generic [ref=e769] [cursor=pointer]:
                - generic [ref=e770]: 
                - text: Add to cart
          - list [ref=e772]:
            - listitem [ref=e773]:
              - link " View Product" [ref=e774] [cursor=pointer]:
                - /url: /product_details/43
                - generic [ref=e775]: 
                - text: View Product
      - generic [ref=e776]:
        - heading "recommended items" [level=2] [ref=e777]
        - generic [ref=e778]:
          - generic [ref=e779]:
            - text:   
            - generic:
              - generic [ref=e783]:
                - img "ecommerce website products" [ref=e784]
                - heading "Rs. 1500" [level=2] [ref=e785]
                - paragraph [ref=e786]: Stylish Dress
                - generic [ref=e787] [cursor=pointer]:
                  - generic [ref=e788]: 
                  - text: Add to cart
              - generic [ref=e792]:
                - img "ecommerce website products" [ref=e793]
                - heading "Rs. 600" [level=2] [ref=e794]
                - paragraph [ref=e795]: Winter Top
                - generic [ref=e796] [cursor=pointer]:
                  - generic [ref=e797]: 
                  - text: Add to cart
              - generic [ref=e801]:
                - img "ecommerce website products" [ref=e802]
                - heading "Rs. 400" [level=2] [ref=e803]
                - paragraph [ref=e804]: Summer White Top
                - generic [ref=e805] [cursor=pointer]:
                  - generic [ref=e806]: 
                  - text: Add to cart
          - link "" [ref=e807] [cursor=pointer]:
            - /url: "#recommended-item-carousel"
          - link "" [ref=e809] [cursor=pointer]:
            - /url: "#recommended-item-carousel"
  - insertion [ref=e812]
  - contentinfo [ref=e814]:
    - generic [ref=e819]:
      - heading "Subscription" [level=2] [ref=e820]
      - generic [ref=e821]:
        - textbox "Your email address" [ref=e822]
        - button "" [ref=e823] [cursor=pointer]
        - paragraph [ref=e825]: Get the most recent updates from our site and be updated your self...
    - paragraph [ref=e829]: Copyright © 2021 All rights reserved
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
      |                       ^ TimeoutError: locator.click: Timeout 15000ms exceeded.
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