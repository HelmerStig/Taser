// module & plugin imports ------------------------------------------------------------------------------------/
// scss & css
const MiniCssExtractPlugin = require("mini-css-extract-plugin"); // import single css file plugin
const CssMinimizerPlugin = require("css-minimizer-webpack-plugin"); // css minimizer
const StylelintPlugin = require('stylelint-webpack-plugin'); // css lint

// html & pug
const HtmlWebpackPlugin = require('html-webpack-plugin'); // import html plugin
const HtmlWebpackPugPlugin = require('html-webpack-pug-plugin'); // import html pug plugin
const HtmlValidatePlugin = require('html-validate-webpack-plugin'); // html validation

// svg sprite
const SVGSpritemapPlugin = require('svg-spritemap-webpack-plugin');

// filecopy
const CopyWebpackPlugin = require('copy-webpack-plugin');

//node native
const fs = require('fs'); // import filesystem plugin
const path = require('path'); // import path from node



// ----------------------------
module.exports = (env, argv) => {

	//pug pages ---------------------------------------------
	let pageArray = [];
	let dir = './src/pug/';
	let files = fs.readdirSync(dir);
	files.forEach(file => {
		if (file.match(/\.pug$/)) {
			let filename = file.substring(0, file.length - 4);
			pageArray.push(
				new HtmlWebpackPlugin({
					template: dir + '/' + filename + '.pug',
					filename: filename + '.html',
					scriptLoading: "defer",
					minify: {
						removeScriptTypeAttributes: true,
					},
				})
			);
		}
	});
	//------------------------------------------------------

	let config = {
		entry: {
			app: './src/app.js' // js file entry point
		},
		output: {
			path: path.resolve(__dirname, 'dist'), // build folder name
			filename: "js/bundle.js", // build file name
			// asset module assets config (fonts, ecc.)
			assetModuleFilename: (pathData) => {
				const filepath = path
					.dirname(pathData.filename)
					.split("/")
					.slice(1)
					.join("/");
				return `${filepath}/[name][ext]`;
			},
		},
		devServer: {
			port: 3001, // live server port
			static: {
				directory: path.join(__dirname, 'dist'), // server path
			},
			compress: true,
		},
		plugins: [
			// pug---------------------------------------
			...pageArray, // array pug pages
			new HtmlWebpackPugPlugin(), // pug plugin
			// sass--------------------------------------
			new MiniCssExtractPlugin({ // single css file plugin
				filename: "css/styles.css", // css output filename
				chunkFilename: "[id].css"
			}),
			// svg sprite--------------------------------
			new SVGSpritemapPlugin('src/svg/*.svg', {
				output: {
					filename: 'svg/wd-sprite.svg'
				},
				sprite: {
					prefix: '', // icon prefix
				}
			}),
			// copy assets (example)
			new CopyWebpackPlugin({
				patterns: [
					{
						from:  'src/assets', to: 'assets'
					},
					{
						from: 'node_modules/bootstrap/dist/js/bootstrap.min.js', to: 'js/vendor'
					}
				]
			}),
			// HTML validation
			new HtmlValidatePlugin(),
			// CSS validation
			//new StylelintPlugin()
		],
		devtool: "source-map", // activate "source-map"-like devtool
		module: {
			rules: [
				{ // glob loader to import all *.scss files from components
					test: /\.js$/,
					 use: 'import-glob-loader'
				},
				{ // rules for pug files ----------------------------------------
					test: /\.pug$/,
					use : [
						{
							loader : 'raw-loader'
						},
						{
							loader : 'pug-html-loader',
							options : {
								pretty:true,
								data : {}
							}
						}
					]
				},
				{ // rules for css/scss files ----------------------------------
					test: /\.s?css$/,
					use: [
						MiniCssExtractPlugin.loader, "css-loader", "sass-loader",
						{
							loader: 'import-glob-loader',
						},
					]
				},
				{ // rules for font files---------------------------------------
					test: /\.(woff(2)?|ttf|eot)(\?v=\d+\.\d+\.\d+)?$/,
					type: 'asset/resource'
				},
			]
		},
		optimization: {
			// css optimizer for production
			minimizer: [
				new CssMinimizerPlugin({
					minimizerOptions: {
						preset: [
							"default",
							{
								// optimizations go here
							},
						],
					},
				}),
			],
		},
	}

	// development config
	if (argv.mode === 'development') {
		return config
	}

	// production config optimizations (currently identical to dev)
	if (argv.mode === 'production') {
		return config
	}
}

