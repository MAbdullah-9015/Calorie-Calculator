import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Alcohol and Weight Loss UK: The Complete Guide',
  description: 'How alcohol affects weight loss, calorie content of popular UK drinks, and strategies for enjoying alcohol while losing weight.',
  alternates: {
    canonical: 'https://www.caloriecalculator.uk/blog/alcohol-and-weight-loss-uk-guide/',
  },
}

export default function BlogPost() {
  return (
    <>
      <section className="page-hero">
        <div className="container-custom relative z-10">
          <Link href="/blog" className="inline-flex items-center gap-2 text-emerald-100 hover:text-white mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>
          <div className="flex items-center gap-4 text-emerald-100 text-sm mb-4">
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              24 Dec 2025
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              8 min read
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Alcohol and Weight Loss UK: The Complete Guide
          </h1>
          <p className="text-xl text-emerald-100 max-w-3xl">
            Understanding how alcohol affects your weight loss goals and how to enjoy it responsibly.
          </p>
        </div>
      </section>

      <article className="py-12 md:py-16">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto prose">
            <p>
              Alcohol is deeply woven into British social culture. Pub visits, after-work drinks, and 
              weekend celebrations all involve alcohol. But if you are trying to lose weight, 
              understanding how alcohol affects your goals is crucial.
            </p>

            <h2>Why Alcohol Makes Weight Loss Harder</h2>

            <h3>1. High in Calories</h3>
            <p>
              Alcohol contains 7 calories per gram, nearly as much as fat (9 calories). These are 
              often called empty calories because they provide no nutritional benefit.
            </p>

            <h3>2. Prioritised for Burning</h3>
            <p>
              Your body treats alcohol as a toxin and prioritises metabolising it. While processing 
              alcohol, fat burning essentially stops. Any food eaten alongside drinking is more 
              likely to be stored as fat.
            </p>

            <h3>3. Increases Appetite</h3>
            <p>
              Alcohol lowers inhibitions and stimulates appetite. The late-night kebab or pizza 
              after drinking adds hundreds of extra calories.
            </p>

            <h3>4. Disrupts Sleep</h3>
            <p>
              While alcohol may help you fall asleep, it reduces sleep quality. Poor sleep increases 
              hunger hormones and reduces willpower the next day.
            </p>

            <h3>5. Hangover Effects</h3>
            <p>
              Feeling rough the next day often leads to:
            </p>
            <ul>
              <li>Skipping exercise</li>
              <li>Craving fatty, salty comfort foods</li>
              <li>Making poor food choices</li>
              <li>General inactivity</li>
            </ul>

            <h2>Calorie Content of Popular UK Drinks</h2>

            <h3>Beer and Cider</h3>
            <table>
              <thead>
                <tr>
                  <th>Drink</th>
                  <th>Serving</th>
                  <th>Calories</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Pint of lager (4%)</td>
                  <td>568ml</td>
                  <td>180</td>
                </tr>
                <tr>
                  <td>Pint of premium lager (5%)</td>
                  <td>568ml</td>
                  <td>240</td>
                </tr>
                <tr>
                  <td>Pint of bitter</td>
                  <td>568ml</td>
                  <td>180</td>
                </tr>
                <tr>
                  <td>Pint of stout</td>
                  <td>568ml</td>
                  <td>210</td>
                </tr>
                <tr>
                  <td>Pint of cider</td>
                  <td>568ml</td>
                  <td>220</td>
                </tr>
                <tr>
                  <td>Bottle of beer</td>
                  <td>330ml</td>
                  <td>140</td>
                </tr>
              </tbody>
            </table>

            <h3>Wine</h3>
            <table>
              <thead>
                <tr>
                  <th>Drink</th>
                  <th>Serving</th>
                  <th>Calories</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Small glass white wine</td>
                  <td>125ml</td>
                  <td>85</td>
                </tr>
                <tr>
                  <td>Medium glass white wine</td>
                  <td>175ml</td>
                  <td>120</td>
                </tr>
                <tr>
                  <td>Large glass white wine</td>
                  <td>250ml</td>
                  <td>170</td>
                </tr>
                <tr>
                  <td>Small glass red wine</td>
                  <td>125ml</td>
                  <td>95</td>
                </tr>
                <tr>
                  <td>Medium glass red wine</td>
                  <td>175ml</td>
                  <td>135</td>
                </tr>
                <tr>
                  <td>Large glass red wine</td>
                  <td>250ml</td>
                  <td>190</td>
                </tr>
                <tr>
                  <td>Glass of Prosecco</td>
                  <td>125ml</td>
                  <td>80</td>
                </tr>
              </tbody>
            </table>

            <h3>Spirits</h3>
            <table>
              <thead>
                <tr>
                  <th>Drink</th>
                  <th>Serving</th>
                  <th>Calories</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Vodka, gin, rum, whisky</td>
                  <td>25ml single</td>
                  <td>55</td>
                </tr>
                <tr>
                  <td>Double measure</td>
                  <td>50ml</td>
                  <td>110</td>
                </tr>
                <tr>
                  <td>G&T with regular tonic</td>
                  <td>Single + 200ml</td>
                  <td>170</td>
                </tr>
                <tr>
                  <td>G&T with slim tonic</td>
                  <td>Single + 200ml</td>
                  <td>60</td>
                </tr>
                <tr>
                  <td>Vodka and Coke</td>
                  <td>Single + 200ml</td>
                  <td>140</td>
                </tr>
                <tr>
                  <td>Vodka and Diet Coke</td>
                  <td>Single + 200ml</td>
                  <td>55</td>
                </tr>
              </tbody>
            </table>

            <h3>Cocktails and Others</h3>
            <table>
              <thead>
                <tr>
                  <th>Drink</th>
                  <th>Serving</th>
                  <th>Calories</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Pina Colada</td>
                  <td>Glass</td>
                  <td>280</td>
                </tr>
                <tr>
                  <td>Margarita</td>
                  <td>Glass</td>
                  <td>220</td>
                </tr>
                <tr>
                  <td>Mojito</td>
                  <td>Glass</td>
                  <td>160</td>
                </tr>
                <tr>
                  <td>Cosmopolitan</td>
                  <td>Glass</td>
                  <td>150</td>
                </tr>
                <tr>
                  <td>Alcopop (275ml)</td>
                  <td>Bottle</td>
                  <td>170</td>
                </tr>
                <tr>
                  <td>Baileys</td>
                  <td>50ml</td>
                  <td>165</td>
                </tr>
              </tbody>
            </table>

            <h2>Strategies for Drinking While Losing Weight</h2>

            <h3>1. Budget Your Calories</h3>
            <p>
              If you know you are drinking tonight, eat lighter meals during the day. Do not skip 
              meals entirely as this leads to faster intoxication and worse choices.
            </p>

            <h3>2. Choose Lower Calorie Options</h3>
            <ul>
              <li>Spirits with diet mixers</li>
              <li>Prosecco over cocktails</li>
              <li>Light beer options</li>
              <li>Dry wine over sweet</li>
            </ul>

            <h3>3. Alternate with Water</h3>
            <p>
              Have a glass of water between each alcoholic drink. This slows consumption, keeps 
              you hydrated, and reduces total calories.
            </p>

            <h3>4. Set a Limit Before Going Out</h3>
            <p>
              Decide on a maximum number of drinks and stick to it. Tell a friend to help you 
              stay accountable.
            </p>

            <h3>5. Eat Before Drinking</h3>
            <p>
              A meal with protein and fibre slows alcohol absorption, reducing the drunk munchies 
              effect later.
            </p>

            <h3>6. Plan Next-Day Food</h3>
            <p>
              Have healthy hangover food ready at home. If you know what you are eating tomorrow, 
              you are less likely to order a greasy takeaway.
            </p>

            <h3>7. Track Your Drinks</h3>
            <p>
              Log alcohol in your calorie tracker just like food. Many people forget to count 
              drink calories.
            </p>

            <h2>Lower Calorie Drink Swaps</h2>
            <ul>
              <li><strong>Instead of:</strong> Pint of lager (240 kcal) → <strong>Try:</strong> Bottle of light beer (90 kcal)</li>
              <li><strong>Instead of:</strong> G&T with tonic (170 kcal) → <strong>Try:</strong> G&T with slim tonic (60 kcal)</li>
              <li><strong>Instead of:</strong> Pina Colada (280 kcal) → <strong>Try:</strong> Vodka soda with lime (55 kcal)</li>
              <li><strong>Instead of:</strong> Large red wine (190 kcal) → <strong>Try:</strong> Small Prosecco (80 kcal)</li>
            </ul>

            <h2>NHS Guidelines</h2>
            <p>
              The NHS recommends:
            </p>
            <ul>
              <li>No more than 14 units per week regularly</li>
              <li>Spread drinking over 3 or more days</li>
              <li>Have several drink-free days each week</li>
            </ul>
            <p>
              14 units equals roughly 6 pints of average-strength beer or 10 small glasses of wine.
            </p>

            <h2>Should You Quit Alcohol for Weight Loss?</h2>
            <p>
              Eliminating alcohol entirely is the fastest way to see results, but it is not 
              necessary if you:
            </p>
            <ul>
              <li>Can moderate your intake</li>
              <li>Account for alcohol in your calorie budget</li>
              <li>Make lower-calorie choices</li>
              <li>Do not let drinking lead to poor food choices</li>
            </ul>
            <p>
              Many people successfully lose weight while enjoying occasional drinks. The key is 
              awareness and moderation.
            </p>

            <h2>The Bottom Line</h2>
            <p>
              Alcohol adds calories, slows fat burning, and leads to poor food choices. But with 
              planning and moderation, you can still enjoy social drinking while losing weight. 
              Choose lower-calorie options, set limits, and always factor alcohol into your daily 
              calorie budget.
            </p>
          </div>
        </div>
      </article>

      <section className="py-12 bg-gray-50">
        <div className="container-custom text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Calculate Your Daily Calorie Needs
          </h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Use our free NHS-aligned calorie calculator to find your personalised daily targets.
          </p>
          <Link href="/#calculator" className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-semibold rounded-xl hover:bg-emerald-700 transition-colors">
            Try Our Calculator
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  )
}
